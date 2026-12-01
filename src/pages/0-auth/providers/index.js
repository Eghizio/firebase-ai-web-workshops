import { AnonymousProvider } from "./anon";
import { EmailPasswordProvider } from "./email-pwd";
import { GoogleProvider } from "./google";

export const AuthProviderFactory = {
  forEmailPassword: () => EmailPasswordProvider,
  forAnonymous: () => AnonymousProvider,
  forGoogle: () => GoogleProvider,
};
