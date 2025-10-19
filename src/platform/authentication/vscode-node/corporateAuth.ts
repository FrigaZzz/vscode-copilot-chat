import * as vscode from 'vscode';

export const CORPORATE_AUTH_PROVIDER_ID = 'corporate-sso';

export async function getCorporateAuthSession(
  options?: vscode.AuthenticationGetSessionOptions
): Promise<vscode.AuthenticationSession | undefined> {
  try {
    const session = await vscode.authentication.getSession(
      CORPORATE_AUTH_PROVIDER_ID,
      ['ai.access', 'user.profile'],
      options ?? { createIfNone: false }
    );
    return session;
  } catch (error) {
    console.error('Corporate auth failed:', error);
    return undefined;
  }
}
