/** Ouvre la fenêtre Google sur le téléphone et renvoie le jeton d'identité signé par Google. */
export interface GoogleIdentity {
  getIdToken(): Promise<string>;
  /** Oublie le compte Google choisi, pour pouvoir en choisir un autre à la prochaine connexion. */
  signOut(): Promise<void>;
}
