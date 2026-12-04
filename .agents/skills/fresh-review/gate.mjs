const milestone = 5;

export function reviewHead(pr, issue) {
  if (pr.state !== 'OPEN' || pr.baseRefName !== 'main' ||
      pr.milestone?.number !== milestone || issue.milestone?.number !== milestone ||
      !issue.url || pr.closingIssuesReferences?.length !== 1 || pr.closingIssuesReferences[0].url !== issue.url) {
    throw new Error('Expected an open MCP milestone PR targeting main and closing one MCP milestone issue.');
  }
  if (!/^[a-f0-9]{40}$/.test(pr.headRefOid)) throw new Error('Missing exact PR head SHA.');
  return pr.headRefOid;
}

export function verifyBase(pr, base) {
  if (!/^[a-f0-9]{40}$/.test(base) || pr.baseRefOid !== base) {
    throw new Error('The PR base changed. Update the branch and obtain a fresh review.');
  }
}

export function mergeArguments(pr, issue, approval) {
  const sha = reviewHead(pr, issue);
  if (approval.sha !== sha) throw new Error('PR head changed. Obtain a fresh review.');
  if (approval.verdict !== 'APPROVE') throw new Error('The current head requires an APPROVE verdict.');
  if (pr.isDraft) throw new Error('The PR is still a draft.');
  return ['pr', 'merge', String(pr.number), '--squash', '--match-head-commit', sha];
}

export function verdictComment(sha, result, testsPassed) {
  if (sha !== result.sha || !/^[a-f0-9]{40}$/.test(sha)) throw new Error('Review head does not match.');
  if (!['APPROVE', 'REQUEST_CHANGES'].includes(result.verdict) ||
      typeof result.report !== 'string' || !result.report.trim() || result.report.length > 12000 ||
      /<!--\s*fresh-review:|^VERDICT:/im.test(result.report)) throw new Error('Malformed review verdict.');
  const verdict = testsPassed ? result.verdict : 'REQUEST_CHANGES';
  return '<!-- fresh-review:' + sha + ' -->\nVERDICT: ' + verdict +
    '\n\n격리된 npm test ' + (testsPassed ? '통과' : '실패') + '\n\n' + result.report.trim();
}
