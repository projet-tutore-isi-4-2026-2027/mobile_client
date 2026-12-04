/** Textes en français : langue de référence, dont les clés typent toutes les autres langues. */
export const fr = {
  'common.back': 'Retour',
  'common.or': 'ou',
  'common.retry': 'Réessayer',
  'common.showPassword': 'Afficher le mot de passe',
  'common.hidePassword': 'Masquer le mot de passe',

  'auth.field.email': 'Adresse e-mail',
  'auth.field.password': 'Mot de passe',
  'auth.field.newPasswordHint': 'Mot de passe (8 caractères minimum)',
  'auth.field.currentPassword': 'Mot de passe actuel',
  'auth.field.confirmPassword': 'Confirmer le nouveau mot de passe',
  'auth.field.phoneNumber': 'Numéro de téléphone',
  'auth.field.code': 'Code à 6 chiffres',

  'auth.login.title': 'Se connecter',
  'auth.login.subtitle': 'Content de vous revoir sur LightWay Cameroon.',
  'auth.login.submit': 'Se connecter',
  'auth.login.forgotPassword': 'Mot de passe oublié ?',
  'auth.login.toRegister': 'Pas encore de compte ? Créer un compte',

  'auth.register.title': 'Créer un compte',
  'auth.register.subtitle': 'Rejoignez LightWay Cameroon.',
  'auth.register.submit': 'Créer mon compte',
  'auth.register.toLogin': 'Déjà un compte ? Se connecter',

  'auth.google.continue': 'Continuer avec Google',

  'auth.phone.continue': 'Continuer avec mon numéro',
  'auth.phone.title': 'Votre numéro',
  'auth.phone.subtitle':
    'Nous vous envoyons un code par SMS. Un compte est créé si le numéro est nouveau.',
  'auth.phone.submit': 'Recevoir le code',

  'auth.code.submit': 'Valider',
  'auth.code.resend': 'Renvoyer le code',
  'auth.code.resendIn': 'Renvoyer le code ({seconds} s)',
  'auth.code.resent': 'Un nouveau code vient d’être envoyé.',

  'auth.emailVerification.title': 'Confirmez votre e-mail',
  'auth.emailVerification.description': 'Un code à 6 chiffres a été envoyé à {email}.',
  'auth.phoneVerification.title': 'Saisissez le code',
  'auth.phoneVerification.description':
    'Un code à 6 chiffres a été envoyé par SMS au {phoneNumber}.',

  'auth.forgotPassword.title': 'Mot de passe oublié',
  'auth.forgotPassword.subtitle':
    'Entrez votre adresse e-mail : vous recevrez un lien pour choisir un nouveau mot de passe.',
  'auth.forgotPassword.submit': 'Envoyer le lien',
  'auth.forgotPassword.sent':
    'Si un compte existe pour {email}, un e-mail vient de partir. Pensez à regarder dans les indésirables.',

  'auth.changePassword.title': 'Changer le mot de passe',
  'auth.changePassword.submit': 'Changer le mot de passe',
  'auth.changePassword.done': 'Mot de passe changé.',

  'account.profile.title': 'Mon profil',
  'account.profile.save': 'Enregistrer',
  'account.profile.saved': 'Profil enregistré.',
  'account.field.firstName': 'Prénom',
  'account.field.lastName': 'Nom',
  'account.field.language': 'Langue',
  'account.photo.change': 'Changer la photo',
  'account.photo.remove': 'Retirer la photo',
  'account.photo.changed': 'Photo mise à jour.',
  'account.photo.removed': 'Photo retirée.',
  'account.summary.incomplete': 'Complétez votre profil pour que la communauté vous reconnaisse.',
  'account.summary.complete': 'Compléter',
  'account.summary.anonymous': 'Conducteur LightWay',

  'home.title': 'Bienvenue sur LightWay',
  'home.mapSoon': 'La carte arrivera ici.',
  'home.profile': 'Mon profil',
  'home.changePassword': 'Changer le mot de passe',
  'home.signOut': 'Se déconnecter',

  'error.generic': 'Une erreur est survenue. Réessayez.',
  'error.status.400': 'Les informations envoyées sont invalides.',
  'error.status.401': 'Votre session a expiré. Reconnectez-vous.',
  'error.status.403': 'Cette action ne vous est pas permise.',
  'error.status.404': 'Élément introuvable.',
  'error.status.409': 'Conflit avec une autre modification. Réessayez.',
  'error.status.413': 'Le fichier est trop volumineux.',
  'error.status.415': 'Format non pris en charge.',
  'error.status.422': 'Les informations saisies ne sont pas acceptées.',
  'error.status.429': 'Trop de demandes. Réessayez dans quelques minutes.',
  'error.status.500': 'Une erreur est survenue sur le serveur. Réessayez.',
  'error.status.503': 'Service momentanément indisponible.',

  // Codes propres au téléphone
  'error.code.NETWORK_ERROR': 'Serveur injoignable. Vérifiez votre connexion.',
  'error.code.INVALID_EMAIL': 'Entrez une adresse e-mail valide.',
  'error.code.INVALID_PHONE_NUMBER': 'Entrez un numéro valide, par exemple 6 90 12 34 56.',
  'error.code.PASSWORD_REQUIRED': 'Entrez votre mot de passe.',
  'error.code.PASSWORD_TOO_SHORT': 'Le mot de passe doit contenir au moins 8 caractères.',
  'error.code.PASSWORD_TOO_LONG': 'Le mot de passe est trop long (72 caractères au plus).',
  'error.code.PASSWORD_MISMATCH': 'Les deux mots de passe ne sont pas identiques.',
  'error.code.INVALID_CODE_FORMAT': 'Le code contient 6 chiffres.',
  'error.code.INVALID_FIRST_NAME': 'Entrez un prénom valide (lettres, espaces, tirets).',
  'error.code.INVALID_LAST_NAME': 'Entrez un nom valide (lettres, espaces, tirets).',
  'error.code.GOOGLE_CANCELLED': 'Connexion Google annulée.',
  'error.code.GOOGLE_FAILED': 'Impossible de se connecter avec Google. Réessayez.',
  'error.code.GOOGLE_UNAVAILABLE':
    'Google n’est pas disponible sur cette version de l’application.',
  'error.code.PHOTO_PERMISSION_DENIED': 'Autorisez l’accès à vos photos pour en choisir une.',

  // Codes communs des services
  'error.code.VALIDATION_FAILED': 'Les informations saisies sont invalides.',
  'error.code.MALFORMED_REQUEST': 'La requête est invalide. Mettez l’application à jour.',
  'error.code.CONCURRENT_MODIFICATION': 'Deux modifications en même temps. Réessayez.',
  'error.code.DATA_CONFLICT': 'Cette donnée existe déjà. Réessayez.',
  'error.code.INTERNAL_ERROR': 'Une erreur est survenue sur le serveur. Réessayez.',
  'error.code.SERVICE_UNAVAILABLE': 'Service momentanément indisponible.',

  // Identité et accès
  'error.code.AUTH_INVALID_PHONE_NUMBER': 'Numéro de téléphone invalide.',
  'error.code.AUTH_INVALID_EMAIL': 'Adresse e-mail invalide.',
  'error.code.AUTH_WEAK_PASSWORD': 'Mot de passe refusé : 8 caractères minimum, 72 au plus.',
  'error.code.AUTH_EMAIL_ALREADY_USED': 'Cette adresse e-mail est déjà utilisée. Connectez-vous.',
  'error.code.AUTH_TOO_MANY_CODE_REQUESTS': 'Trop de codes demandés. Réessayez dans 10 minutes.',
  'error.code.AUTH_INVALID_OR_EXPIRED_CODE': 'Code incorrect ou expiré.',
  'error.code.AUTH_TOO_MANY_ATTEMPTS': 'Trop d’essais. Demandez un nouveau code.',
  'error.code.AUTH_INVALID_CREDENTIALS': 'E-mail ou mot de passe incorrect.',
  'error.code.AUTH_LOGIN_TEMPORARILY_LOCKED':
    'Trop d’essais de mot de passe. Réessayez dans {retryAfterMinutes} minutes.',
  'error.code.AUTH_EMAIL_NOT_VERIFIED': 'Confirmez d’abord votre adresse e-mail.',
  'error.code.AUTH_ACCOUNT_SUSPENDED': 'Ce compte est suspendu.',
  'error.code.AUTH_CLIENT_NOT_ALLOWED':
    'Ce compte est un compte administrateur : utilisez la plateforme d’administration.',
  'error.code.AUTH_INVALID_GOOGLE_TOKEN': 'Connexion Google refusée. Réessayez.',
  'error.code.AUTH_GOOGLE_EMAIL_NOT_VERIFIED':
    'Votre compte Google n’a pas d’adresse e-mail vérifiée. Utilisez une autre méthode.',
  'error.code.AUTH_INVALID_REFRESH_TOKEN': 'Votre session a expiré. Reconnectez-vous.',
  'error.code.AUTH_SESSION_EXPIRED': 'Votre session a expiré. Reconnectez-vous.',
  'error.code.AUTH_SESSION_REVOKED': 'Votre session a été fermée. Reconnectez-vous.',
  'error.code.AUTH_REFRESH_TOKEN_REUSED':
    'Votre session a été fermée par sécurité. Reconnectez-vous.',
  'error.code.AUTH_UNAUTHENTICATED': 'Votre session a expiré. Reconnectez-vous.',
  'error.code.AUTH_TOKEN_EXPIRED': 'Votre session a expiré. Reconnectez-vous.',
  'error.code.AUTH_ACCESS_DENIED': 'Cette action ne vous est pas permise.',
  'error.code.AUTH_CURRENT_PASSWORD_INVALID': 'Mot de passe actuel incorrect.',
  'error.code.IDENTITY_NO_PASSWORD':
    'Votre compte n’a pas de mot de passe (connexion par téléphone ou Google).',
  'error.code.IDENTITY_NOT_FOUND': 'Compte introuvable. Reconnectez-vous.',
  'error.code.AUTH_INVALID_RESET_TOKEN': 'Ce lien n’est plus valable. Demandez-en un nouveau.',

  // Comptes
  'error.code.ACCOUNT_NOT_EDITABLE': 'Ce profil ne peut plus être modifié.',
  'error.code.ACCOUNT_NOT_FOUND': 'Profil introuvable.',
  'error.code.ACCOUNT_PHOTO_NOT_FOUND': 'Aucune photo pour ce profil.',
  'error.code.ACCOUNT_PHOTO_TOO_LARGE': 'La photo dépasse 5 Mo.',
  'error.code.ACCOUNT_PHOTO_UNSUPPORTED_TYPE': 'Choisissez une image JPEG, PNG ou WebP.',
  'error.code.ACCOUNT_VERSION_CONFLICT':
    'Votre profil a été modifié ailleurs. Il vient d’être rechargé : recommencez.',
} as const;

export type TranslationKey = keyof typeof fr;
