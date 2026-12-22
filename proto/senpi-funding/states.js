window.PROTO = {
 "name": "senpi-funding",
 "w": 390,
 "h": 844,
 "phone": true,
 "start": "card-secure",
 "states": {
  "card-secure": {
   "img": "img/card-secure.webp",
   "alt": "Trade for real: three steps before it goes live. Secure your wallet is first",
   "say": "The agent proposed a strategy. To trade for real there are three steps. Press Secure wallet.",
   "hots": [
    {
     "x": 157,
     "y": 640,
     "w": 196,
     "h": 48,
     "label": "Secure wallet",
     "r": 22,
     "to": "secure",
     "next": true
    }
   ]
  },
  "secure": {
   "img": "img/secure.webp",
   "alt": "Secure your wallet, step 1 of 2: authenticator app, SMS or passkey",
   "say": "Secure your wallet, 1 of 2. Press Passkey.",
   "hots": [
    {
     "x": 29,
     "y": 753,
     "w": 332,
     "h": 56,
     "label": "Passkey",
     "r": 22,
     "to": "verify",
     "next": true
    }
   ],
   "html": "<svg class=\"scrim\" viewBox=\"0 0 390 844\" width=\"390\" height=\"844\" aria-hidden=\"true\" style=\"position:absolute;left:0;top:0;pointer-events:none\"><path fill=\"#000\" fill-opacity=\"0.51\" fill-rule=\"evenodd\" d=\"M0 0H390V844H0ZM32 457H358A20 20 0 0 1 378 477V804A20 20 0 0 1 358 824H32A20 20 0 0 1 12 804V477A20 20 0 0 1 32 457Z\"/></svg>"
  },
  "verify": {
   "img": "img/verify.webp",
   "alt": "Verify it's you with a passkey",
   "say": "Verify it's you. Press Use passkey.",
   "hots": [
    {
     "x": 29,
     "y": 713,
     "w": 332,
     "h": 52,
     "label": "Use passkey",
     "r": 22,
     "to": "authorise",
     "next": true
    },
    {
     "x": 29,
     "y": 769,
     "w": 332,
     "h": 40,
     "label": "Back",
     "r": 20,
     "to": "secure"
    }
   ],
   "html": "<svg class=\"scrim\" viewBox=\"0 0 390 844\" width=\"390\" height=\"844\" aria-hidden=\"true\" style=\"position:absolute;left:0;top:0;pointer-events:none\"><path fill=\"#000\" fill-opacity=\"0.51\" fill-rule=\"evenodd\" d=\"M0 0H390V844H0ZM32 565H358A20 20 0 0 1 378 585V804A20 20 0 0 1 358 824H32A20 20 0 0 1 12 804V585A20 20 0 0 1 32 565Z\"/></svg>"
  },
  "authorise": {
   "img": "img/authorise.webp",
   "alt": "Authorise Senpi to trade, step 2 of 2: what the agent can and cannot do",
   "say": "Authorise Senpi to trade, 2 of 2. Press Authorise.",
   "hots": [
    {
     "x": 29,
     "y": 713,
     "w": 332,
     "h": 52,
     "label": "Authorise",
     "r": 22,
     "to": "verify2",
     "next": true
    }
   ],
   "html": "<svg class=\"scrim\" viewBox=\"0 0 390 844\" width=\"390\" height=\"844\" aria-hidden=\"true\" style=\"position:absolute;left:0;top:0;pointer-events:none\"><path fill=\"#000\" fill-opacity=\"0.51\" fill-rule=\"evenodd\" d=\"M0 0H390V844H0ZM32 425H358A20 20 0 0 1 378 445V804A20 20 0 0 1 358 824H32A20 20 0 0 1 12 804V445A20 20 0 0 1 32 425Z\"/></svg>"
  },
  "verify2": {
   "img": "img/verify2.webp",
   "alt": "Verify it's you again, to sign the authorisation",
   "say": "Verify once more. Press Use passkey.",
   "hots": [
    {
     "x": 29,
     "y": 713,
     "w": 332,
     "h": 52,
     "label": "Use passkey",
     "r": 22,
     "to": "card-fund",
     "next": true
    },
    {
     "x": 29,
     "y": 769,
     "w": 332,
     "h": 40,
     "label": "Back",
     "r": 20,
     "to": "authorise"
    }
   ],
   "html": "<svg class=\"scrim\" viewBox=\"0 0 390 844\" width=\"390\" height=\"844\" aria-hidden=\"true\" style=\"position:absolute;left:0;top:0;pointer-events:none\"><path fill=\"#000\" fill-opacity=\"0.51\" fill-rule=\"evenodd\" d=\"M0 0H390V844H0ZM32 565H358A20 20 0 0 1 378 585V804A20 20 0 0 1 358 824H32A20 20 0 0 1 12 804V585A20 20 0 0 1 32 565Z\"/></svg>"
  },
  "card-fund": {
   "img": "img/card-fund.webp",
   "alt": "The deploy card: wallet secured, agent authorised, add 100 dollars is next",
   "say": "Secured and authorised. Funding is next. Press Add $100.",
   "hots": [
    {
     "x": 157,
     "y": 632,
     "w": 196,
     "h": 48,
     "label": "Add $100",
     "r": 22,
     "to": "methods",
     "next": true
    }
   ]
  },
  "methods": {
   "img": "img/methods.webp",
   "alt": "Fund Your Wallet: ways to add money, above a block saying the wallet, the funds and the control are yours",
   "say": "Fund Your Wallet. Press Deposit USDC.",
   "hots": [
    {
     "x": 20,
     "y": 366,
     "w": 350,
     "h": 68,
     "label": "Deposit USDC",
     "r": 22,
     "to": "deposit",
     "next": true
    }
   ]
  },
  "deposit": {
   "img": "img/deposit.webp",
   "alt": "Deposit crypto: USDC from Base, a deposit address to copy, and the same trust block",
   "say": "Deposit crypto. Press Copy Address.",
   "hots": [
    {
     "x": 36,
     "y": 494,
     "w": 318,
     "h": 48,
     "label": "Copy Address",
     "r": 22,
     "to": "copied",
     "next": true
    },
    {
     "x": 20,
     "y": 240,
     "w": 40,
     "h": 40,
     "label": "Back to funding methods",
     "r": 20,
     "to": "methods"
    }
   ]
  },
  "copied": {
   "img": "img/copied.webp",
   "alt": "The address is copied",
   "say": "Address copied. The deposit is sent from outside the app. Press back.",
   "hots": [
    {
     "x": 20,
     "y": 240,
     "w": 40,
     "h": 40,
     "label": "Back to funding methods",
     "r": 20,
     "to": "methods-again",
     "next": true
    }
   ]
  },
  "methods-again": {
   "img": "img/methods-again.webp",
   "alt": "Fund Your Wallet again",
   "say": "Close the sheet by pressing above it.",
   "hots": [
    {
     "x": 0,
     "y": 60,
     "w": 390,
     "h": 82,
     "label": "Close the funding sheet",
     "r": 16,
     "to": "checking",
     "next": true
    }
   ]
  },
  "checking": {
   "img": "img/checking.webp",
   "alt": "The deploy card checking for the deposit",
   "say": "Checking for your deposit.",
   "hots": [],
   "auto": {
    "to": "funded",
    "ms": 1500
   }
  },
  "funded": {
   "img": "img/funded.webp",
   "alt": "The deploy card: Funded, 100 dollars ready, with Deploy strategy",
   "say": "Funded, $100 ready. Press Deploy strategy.",
   "hots": [
    {
     "x": 157,
     "y": 632,
     "w": 196,
     "h": 48,
     "label": "Deploy strategy",
     "r": 22,
     "to": "deploy-01",
     "next": true
    }
   ]
  },
  "deploy-01": {
   "img": "img/deploy-01.webp",
   "alt": "Deploying, step 1 of 5",
   "say": "Deploying 1 of 5: moving $100 to its strategy wallet.",
   "hots": [],
   "auto": {
    "to": "deploy-02",
    "ms": 1300
   }
  },
  "deploy-02": {
   "img": "img/deploy-02.webp",
   "alt": "Deploying, step 2 of 5",
   "say": "Deploying 2 of 5: creating the strategy.",
   "hots": [],
   "auto": {
    "to": "deploy-03",
    "ms": 1100
   }
  },
  "deploy-03": {
   "img": "img/deploy-03.webp",
   "alt": "Deploying, step 3 of 5",
   "say": "Deploying 3 of 5: starting the scanner.",
   "hots": [],
   "auto": {
    "to": "deploy-04",
    "ms": 1000
   }
  },
  "deploy-04": {
   "img": "img/deploy-04.webp",
   "alt": "Deploying, step 4 of 5",
   "say": "Deploying 4 of 5: arming trailing stops.",
   "hots": [],
   "auto": {
    "to": "deploy-05",
    "ms": 1400
   }
  },
  "deploy-05": {
   "img": "img/deploy-05.webp",
   "alt": "Deploying, step 5 of 5",
   "say": "Deploying 5 of 5: going live.",
   "hots": [],
   "auto": {
    "to": "live",
    "ms": 900
   }
  },
  "live": {
   "img": "img/live.webp",
   "alt": "Deployed: live on BTC, first scan in 30 seconds",
   "say": "Deployed. Live on BTC, first scan in 30 seconds.",
   "hots": []
  }
 }
};
