import { beforeAll, describe, expect, it, vi } from 'vitest';
import { CopilotTokenManager } from './copilotTokenManager';
import { CapiClient } from '../../endpoint/common/capiClient';
import { Response } from '../../networking/common/fetcherService';

describe('CopilotTokenManager', () => {
  let capiClient: CapiClient;
  let copilotTokenManager: CopilotTokenManager;

  beforeAll(() => {
    capiClient = new CapiClient(
      {} as any,
      {} as any,
      {} as any,
    );
    copilotTokenManager = new CopilotTokenManager({} as any, capiClient);
  });

  it('should get a new token if there is no active token', async () => {
    const mockSession = {
      accessToken: 'mock-token',
      account: { id: 'mock-account-id' },
    };
    const mockToken = {
      token: 'mock-copilot-token',
      expires_at: Date.now() / 1000 + 3600,
    };

    const fetcher = vi.fn().mockResolvedValue(new Response(JSON.stringify(mockToken), 200));
    vi.spyOn(capiClient as any, 'fetch').mockImplementation(fetcher);

    const result = await copilotTokenManager.getCopilotToken(mockSession as any, false);

    expect(result.token).toEqual(mockToken.token);
  });
});
