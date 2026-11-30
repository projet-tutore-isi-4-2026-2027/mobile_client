/** Ouvre la fenêtre Google sur le téléphone et renvoie le jeton d'identité signé par Google. */
export interface GoogleIdentity {
  getIdToken(): Promise<string>;
}
