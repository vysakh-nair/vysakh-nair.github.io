window.PROTO = {
 "name": "senpi-simulations-app",
 "w": 390,
 "h": 844,
 "start": "start",
 "states": {
  "start": {
   "img": "img/start.webp",
   "alt": "The app on a new chat, with Get started in the chip row",
   "say": "Press Get started.",
   "hots": [
    {
     "x": 12,
     "y": 690,
     "w": 135,
     "h": 32,
     "label": "Get started",
     "r": 16,
     "to": "started",
     "next": true
    }
   ]
  },
  "started": {
   "img": "img/started.webp",
   "alt": "Get started: four steps, the last Help me choose a trading strategy",
   "say": "Press step 4.",
   "hots": [
    {
     "x": 12,
     "y": 626,
     "w": 366,
     "h": 44,
     "label": "Help me choose a trading strategy",
     "r": 22,
     "to": "q1",
     "next": true
    },
    {
     "x": 12,
     "y": 690,
     "w": 135,
     "h": 32,
     "label": "Close the list",
     "r": 16,
     "to": "start"
    }
   ]
  },
  "q1": {
   "img": "img/q1.webp",
   "alt": "The agent asks what matters most, with options",
   "say": "Press Steady growth.",
   "hots": [
    {
     "x": 21,
     "y": 574,
     "w": 348,
     "h": 61,
     "label": "Steady growth",
     "r": 16,
     "to": "a1",
     "next": true
    }
   ]
  },
  "a1": {
   "img": "img/a1.webp",
   "alt": "Steady growth chosen; the next question is arriving",
   "say": "The agent is answering.",
   "hots": [],
   "auto": {
    "to": "q2",
    "ms": 1300
   }
  },
  "q2": {
   "img": "img/q2.webp",
   "alt": "The agent asks how hands-on you want to be",
   "say": "Press Fully hands-off.",
   "hots": [
    {
     "x": 21,
     "y": 637,
     "w": 348,
     "h": 61,
     "label": "Fully hands-off",
     "r": 16,
     "to": "a2",
     "next": true
    }
   ]
  },
  "a2": {
   "img": "img/a2.webp",
   "alt": "Fully hands-off chosen; the agent is picking a strategy",
   "say": "The agent is picking a strategy.",
   "hots": [],
   "auto": {
    "to": "card",
    "ms": 2000
   }
  },
  "card": {
   "img": "img/card.webp",
   "alt": "The agent's pick, Beaver Steady, with Simulation suggested and a virtual amount",
   "say": "Press Confirm simulation.",
   "hots": [
    {
     "x": 157,
     "y": 640,
     "w": 196,
     "h": 48,
     "label": "Confirm simulation",
     "r": 22,
     "to": "deploy-1",
     "next": true
    }
   ]
  },
  "deploy-1": {
   "img": "img/deploy-1.webp",
   "alt": "Deploying, step 1 of 5",
   "say": "Starting the simulation.",
   "hots": [],
   "auto": {
    "to": "deploy-2",
    "ms": 1200
   }
  },
  "deploy-2": {
   "img": "img/deploy-2.webp",
   "alt": "Deploying, step 2 of 5",
   "say": "Starting the simulation.",
   "hots": [],
   "auto": {
    "to": "deploy-3",
    "ms": 1200
   }
  },
  "deploy-3": {
   "img": "img/deploy-3.webp",
   "alt": "Deploying, step 3 of 5",
   "say": "Starting the simulation.",
   "hots": [],
   "auto": {
    "to": "deploy-4",
    "ms": 1200
   }
  },
  "deploy-4": {
   "img": "img/deploy-4.webp",
   "alt": "Deploying, step 4 of 5",
   "say": "Starting the simulation.",
   "hots": [],
   "auto": {
    "to": "deploy-5",
    "ms": 1200
   }
  },
  "deploy-5": {
   "img": "img/deploy-5.webp",
   "alt": "Deploying, step 5 of 5",
   "say": "Starting the simulation.",
   "hots": [],
   "auto": {
    "to": "sim-started",
    "ms": 1200
   }
  },
  "sim-started": {
   "img": "img/sim-started.webp",
   "alt": "Simulation started",
   "say": "Press View strategy.",
   "hots": [
    {
     "x": 158,
     "y": 245,
     "w": 195,
     "h": 48,
     "label": "View strategy",
     "r": 22,
     "to": "sim",
     "next": true
    }
   ]
  },
  "sim": {
   "img": "img/sim.webp",
   "alt": "The new simulation's page",
   "say": "Press back.",
   "hots": [
    {
     "x": 8,
     "y": 8,
     "w": 44,
     "h": 44,
     "label": "Back to the simulations",
     "r": 22,
     "to": "sims",
     "next": true
    }
   ]
  },
  "sims": {
   "img": "img/sims.webp",
   "alt": "Sims: group, sort, time window, filters, and Keep all private",
   "say": "Scroll down.",
   "hots": [
    {
     "x": 16,
     "y": 700,
     "w": 358,
     "h": 120,
     "label": "Scroll down",
     "r": 12,
     "to": "cards",
     "next": true
    },
    {
     "x": 16,
     "y": 131,
     "w": 59,
     "h": 32,
     "label": "Group by strategy",
     "r": 16,
     "to": "group"
    },
    {
     "x": 83,
     "y": 131,
     "w": 108,
     "h": 32,
     "label": "Sort",
     "r": 16,
     "to": "sort"
    },
    {
     "x": 295,
     "y": 131,
     "w": 83,
     "h": 32,
     "label": "Filters",
     "r": 16,
     "to": "filters"
    },
    {
     "x": 332,
     "y": 195,
     "w": 48,
     "h": 32,
     "label": "Keep all private",
     "r": 16,
     "to": "private"
    }
   ]
  },
  "cards": {
   "img": "img/cards.webp",
   "alt": "A variant card with its vs original line: Beat by 27.1%",
   "say": "Press the info mark.",
   "hots": [
    {
     "x": 165,
     "y": 301,
     "w": 36,
     "h": 36,
     "label": "What vs original means",
     "r": 18,
     "to": "vs-help",
     "next": true
    },
    {
     "x": 30,
     "y": 54,
     "w": 330,
     "h": 30,
     "label": "Open TSLA gap fill",
     "r": 15,
     "to": "detail"
    }
   ]
  },
  "vs-help": {
   "img": "img/vs-help.webp",
   "alt": "vs original: this sim +17.7%, three copies of the original -26.2% to -9.4%, beat the best by 27.1%",
   "say": "vs original, explained.",
   "hots": [
    {
     "x": 0,
     "y": 0,
     "w": 390,
     "h": 296,
     "label": "Close",
     "r": 0,
     "to": "cards",
     "next": true
    }
   ]
  },
  "detail": {
   "img": "img/detail.webp",
   "alt": "TSLA gap fill v26: 3rd of 40 in its batch, and how it did against the copies",
   "say": "Press 1 of 80 variants.",
   "hots": [
    {
     "x": 144,
     "y": 376,
     "w": 93,
     "h": 26,
     "label": "1 of 80 variants: the idea",
     "r": 6,
     "to": "idea",
     "next": true
    },
    {
     "x": 16,
     "y": 780,
     "w": 98,
     "h": 48,
     "label": "Take it live",
     "r": 22,
     "to": "live-ask"
    },
    {
     "x": 272,
     "y": 346,
     "w": 78,
     "h": 28,
     "label": "Download fills",
     "r": 14,
     "to": "fills"
    }
   ]
  },
  "fills": {
   "img": "img/fills.webp",
   "alt": "Download fills: choose a period",
   "say": "Close it.",
   "hots": [
    {
     "x": 342,
     "y": 507,
     "w": 36,
     "h": 36,
     "label": "Close",
     "r": 18,
     "to": "detail",
     "next": true
    }
   ]
  },
  "live-ask": {
   "img": "img/live-ask.webp",
   "alt": "Take it live wrote the request into the chat",
   "say": "Press send.",
   "hots": [
    {
     "x": 335,
     "y": 747,
     "w": 34,
     "h": 34,
     "label": "Send",
     "r": 17,
     "to": "live-reply",
     "next": true
    }
   ]
  },
  "live-reply": {
   "img": "img/live-reply.webp",
   "alt": "The go-live card: amount, then securing the wallet",
   "say": "Nothing goes live without a yes.",
   "hots": []
  },
  "idea": {
   "img": "img/idea.webp",
   "alt": "The idea: Senpi's read, the robust zone and the leader, then next moves",
   "say": "Press Run a tighter sweep.",
   "hots": [
    {
     "x": 36,
     "y": 745,
     "w": 318,
     "h": 36,
     "label": "Run a tighter sweep around the robust zone",
     "r": 18,
     "to": "sweep-ask",
     "next": true
    },
    {
     "x": 16,
     "y": 800,
     "w": 358,
     "h": 44,
     "label": "Scroll down to every variant",
     "r": 12,
     "to": "idea-variants"
    }
   ]
  },
  "idea-variants": {
   "img": "img/idea-variants.webp",
   "alt": "Every variant on one chart, then the list",
   "say": "Every variant.",
   "hots": []
  },
  "sweep-ask": {
   "img": "img/sweep-ask.webp",
   "alt": "The sweep request written into the chat",
   "say": "Press send.",
   "hots": [
    {
     "x": 335,
     "y": 747,
     "w": 34,
     "h": 34,
     "label": "Send",
     "r": 17,
     "to": "sweep-reply",
     "next": true
    }
   ]
  },
  "sweep-reply": {
   "img": "img/sweep-reply.webp",
   "alt": "The agent proposes three simulations to run",
   "say": "The agent's proposal.",
   "hots": []
  },
  "group": {
   "img": "img/group.webp",
   "alt": "Grouped by strategy: each idea shows its best variant",
   "say": "Expand TSLA gap fill.",
   "hots": [
    {
     "x": 16,
     "y": 665,
     "w": 358,
     "h": 56,
     "label": "Expand TSLA gap fill",
     "r": 16,
     "to": "group-more",
     "next": true
    },
    {
     "x": 16,
     "y": 131,
     "w": 59,
     "h": 32,
     "label": "Ungroup",
     "r": 16,
     "to": "sims"
    }
   ]
  },
  "group-more": {
   "img": "img/group-more.webp",
   "alt": "TSLA gap fill expanded to its variants",
   "say": "Grouped.",
   "hots": [
    {
     "x": 16,
     "y": 293,
     "w": 358,
     "h": 56,
     "label": "Collapse TSLA gap fill",
     "r": 16,
     "to": "group"
    }
   ]
  },
  "sort": {
   "img": "img/sort.webp",
   "alt": "Sort: Sharpe by default",
   "say": "Press ROE.",
   "hots": [
    {
     "x": 20,
     "y": 484,
     "w": 350,
     "h": 44,
     "label": "ROE",
     "r": 12,
     "to": "by-return",
     "next": true
    },
    {
     "x": 334,
     "y": 388,
     "w": 36,
     "h": 36,
     "label": "Close",
     "r": 18,
     "to": "sims"
    }
   ]
  },
  "by-return": {
   "img": "img/by-return.webp",
   "alt": "Ranked by ROE",
   "say": "Ranked by ROE.",
   "hots": [
    {
     "x": 83,
     "y": 131,
     "w": 90,
     "h": 32,
     "label": "Sort",
     "r": 16,
     "to": "sort"
    }
   ]
  },
  "filters": {
   "img": "img/filters.webp",
   "alt": "Filters: status, start date, minimum trades",
   "say": "Press Done.",
   "hots": [
    {
     "x": 199,
     "y": 788,
     "w": 171,
     "h": 40,
     "label": "Done",
     "r": 20,
     "to": "sims",
     "next": true
    },
    {
     "x": 334,
     "y": 478,
     "w": 36,
     "h": 36,
     "label": "Close",
     "r": 18,
     "to": "sims"
    }
   ]
  },
  "private": {
   "img": "img/private.webp",
   "alt": "Private HyperSims comes with Advanced and Quant; results still rank under the username",
   "say": "Private is a plan perk.",
   "hots": [
    {
     "x": 20,
     "y": 768,
     "w": 350,
     "h": 48,
     "label": "Not now",
     "r": 22,
     "to": "sims",
     "next": true
    }
   ]
  }
 },
 "skip": {
  "to": "sims",
  "label": "Skip to simulations",
  "from": [
   "start",
   "started",
   "q1",
   "a1",
   "q2",
   "a2",
   "card",
   "deploy-1",
   "deploy-2",
   "deploy-3",
   "deploy-4",
   "deploy-5",
   "sim-started",
   "sim"
  ]
 }
};
