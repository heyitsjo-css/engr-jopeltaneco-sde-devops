import { describe, expect, it } from 'vitest';
import { demonstrationDataset, escapeHtml, fetchPublicRepository, stageDefinitions } from '../src/domain';

describe('PIPELINE CONTROL domain', () => {
  it('provides twelve ordered pipeline stages', () => {
    expect(stageDefinitions).toHaveLength(12);
    expect(stageDefinitions[0].name).toBe('SOURCE');
    expect(stageDefinitions.at(-1)?.name).toBe('HEALTH VERIFICATION');
  });

  it('marks demonstration records explicitly', () => {
    expect(demonstrationDataset.state).toBe('DEMONSTRATION DATA');
  });

  it('connects to public GitHub API with live labels', async () => {
    const responses = [
      { ok: true, status: 200, json: async () => ({ workflow_runs: [{ id: 10, name: 'CI', status: 'completed', conclusion: 'success', head_branch: 'main', head_sha: 'abc', event: 'push', created_at: '', updated_at: '', html_url: 'https://example.test/run' }] }) },
      { ok: true, status: 200, json: async () => ({ jobs: [{ id: 1, name: 'quality', status: 'completed', conclusion: 'success', started_at: '', completed_at: '', html_url: '', steps: [] }] }) },
      { ok: true, status: 200, json: async () => [] },
    ];
    const fetchMock = async () => responses.shift() as Response;
    const result = await fetchPublicRepository('owner', 'repo', fetchMock as typeof fetch);
    expect(result.state).toBe('LIVE DATA');
    expect(result.runs[0].sha).toBe('abc');
  });

  it('rejects invalid repository identifiers', async () => {
    await expect(fetchPublicRepository('../../bad', 'repo')).rejects.toThrow();
  });

  it('returns a rate-limit-safe error instead of fabricated live data', async () => {
    const fetchMock = async () => ({ ok: false, status: 429, json: async () => ({}) }) as Response;
    await expect(fetchPublicRepository('owner', 'ratelimit', fetchMock as typeof fetch)).rejects.toThrow('rate limit');
  });

  it('escapes API-derived run and release fields', () => {
    expect(escapeHtml('<script>alert(1)</script>')).not.toContain('<script>');
  });
});
