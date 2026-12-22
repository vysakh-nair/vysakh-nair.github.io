window.PROTO = {
 "name": "senpi-simulations",
 "w": 1440,
 "h": 900,
 "start": "start",
 "states": {
  "start": {
   "img": "img/start.webp",
   "alt": "A new chat with Senpi and Get started, whose last step is Help me choose a trading strategy",
   "say": "A new chat. Press Help me choose a trading strategy.",
   "hots": [
    {
     "x": 508,
     "y": 691,
     "w": 228,
     "h": 34,
     "label": "Help me choose a trading strategy",
     "r": 17,
     "to": "asked",
     "next": true
    }
   ]
  },
  "asked": {
   "img": "img/asked.webp",
   "alt": "The request written into the message box",
   "say": "The step wrote the request. Press send.",
   "hots": [
    {
     "x": 1191,
     "y": 804,
     "w": 30,
     "h": 30,
     "label": "Send",
     "r": 15,
     "to": "sent",
     "next": true
    }
   ]
  },
  "sent": {
   "img": "img/sent.webp",
   "alt": "The request sent; the agent is answering",
   "say": "Sent. The agent is answering.",
   "hots": [],
   "auto": {
    "to": "q1",
    "ms": 1000
   }
  },
  "q1": {
   "img": "img/q1.webp",
   "alt": "The agent asks what matters most, with options",
   "say": "Press Steady growth.",
   "hots": [
    {
     "x": 479,
     "y": 636,
     "w": 742,
     "h": 60,
     "label": "Steady growth",
     "r": 22,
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
     "x": 479,
     "y": 698,
     "w": 742,
     "h": 60,
     "label": "Fully hands-off",
     "r": 22,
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
    "ms": 1500
   }
  },
  "card": {
   "img": "img/card.webp",
   "alt": "The agent's pick as a card, with Run simulation suggested",
   "say": "Press Run simulation.",
   "hots": [
    {
     "x": 615,
     "y": 640,
     "w": 594,
     "h": 44,
     "label": "Run simulation",
     "r": 22,
     "to": "deploy-0",
     "next": true
    }
   ]
  },
  "deploy-0": {
   "img": "img/deploy-0.webp",
   "alt": "Starting the simulation, step 1 of 5",
   "say": "Starting the simulation.",
   "hots": [],
   "auto": {
    "to": "deploy-1",
    "ms": 1200
   }
  },
  "deploy-1": {
   "img": "img/deploy-1.webp",
   "alt": "Starting the simulation, step 2 of 5",
   "say": "Starting the simulation.",
   "hots": [],
   "auto": {
    "to": "deploy-2",
    "ms": 1200
   }
  },
  "deploy-2": {
   "img": "img/deploy-2.webp",
   "alt": "Starting the simulation, step 3 of 5",
   "say": "Starting the simulation.",
   "hots": [],
   "auto": {
    "to": "deploy-3",
    "ms": 1200
   }
  },
  "deploy-3": {
   "img": "img/deploy-3.webp",
   "alt": "Starting the simulation, step 4 of 5",
   "say": "Starting the simulation.",
   "hots": [],
   "auto": {
    "to": "deploy-4",
    "ms": 1200
   }
  },
  "deploy-4": {
   "img": "img/deploy-4.webp",
   "alt": "Starting the simulation, step 5 of 5",
   "say": "Starting the simulation.",
   "hots": [],
   "auto": {
    "to": "started",
    "ms": 1200
   }
  },
  "started": {
   "img": "img/started.webp",
   "alt": "The simulation is running",
   "say": "Press View strategy.",
   "hots": [
    {
     "x": 615,
     "y": 528,
     "w": 594,
     "h": 44,
     "label": "View strategy",
     "r": 22,
     "to": "sim",
     "next": true
    }
   ]
  },
  "sim": {
   "img": "img/sim.webp",
   "alt": "The new simulation's own page",
   "say": "Press the back arrow.",
   "hots": [
    {
     "x": 278,
     "y": 4,
     "w": 44,
     "h": 44,
     "label": "Back to Simulations",
     "r": 22,
     "to": "sims",
     "next": true
    }
   ]
  },
  "sims": {
   "img": "img/sims.webp",
   "alt": "Your strategies: live and simulated balances, then the Simulations list",
   "say": "Scroll down to the table.",
   "hots": [
    {
     "x": 292,
     "y": 720,
     "w": 716,
     "h": 170,
     "label": "Scroll down to the table",
     "r": 12,
     "to": "table",
     "next": true
    }
   ]
  },
  "table": {
   "img": "img/table.webp",
   "alt": "Simulations as a table, with a vs original column next to ROE",
   "say": "Each variant against copies of its original. Tick two to compare.",
   "hots": [
    {
     "x": 290,
     "y": 360,
     "w": 32,
     "h": 32,
     "label": "Select Mantis v25",
     "r": 8,
     "to": "one",
     "next": true
    },
    {
     "x": 326,
     "y": 350,
     "w": 116,
     "h": 28,
     "label": "Open Mantis v25",
     "r": 8,
     "to": "detail"
    },
    {
     "x": 846,
     "y": 244,
     "w": 24,
     "h": 24,
     "label": "What vs original means",
     "r": 12,
     "to": "vs-help"
    },
    {
     "x": 382,
     "y": 143,
     "w": 163,
     "h": 32,
     "label": "Group by strategy",
     "r": 16,
     "to": "grouped"
    },
    {
     "x": 772,
     "y": 143,
     "w": 107,
     "h": 32,
     "label": "Sort",
     "r": 16,
     "to": "sort"
    },
    {
     "x": 887,
     "y": 145,
     "w": 60,
     "h": 28,
     "label": "Card view",
     "r": 14,
     "to": "cards"
    },
    {
     "x": 292,
     "y": 100,
     "w": 44,
     "h": 31,
     "label": "Live strategies",
     "r": 16,
     "to": "live"
    },
    {
     "x": 774,
     "y": 362,
     "w": 96,
     "h": 28,
     "label": "Mantis v25 against the original",
     "r": 8,
     "to": "vs-cell"
    },
    {
     "x": 958,
     "y": 244,
     "w": 50,
     "h": 600,
     "label": "Scroll the table sideways",
     "r": 8,
     "to": "right"
    },
    {
     "x": 12,
     "y": 190,
     "w": 235,
     "h": 34,
     "label": "Discover",
     "r": 10,
     "to": "explorer"
    }
   ]
  },
  "vs-help": {
   "img": "img/vs-help.webp",
   "alt": "What vs original means: each variant against three copies of its original",
   "say": "vs original, explained.",
   "hots": [
    {
     "x": 846,
     "y": 244,
     "w": 24,
     "h": 24,
     "label": "Close",
     "r": 12,
     "to": "table"
    }
   ]
  },
  "vs-cell": {
   "img": "img/vs-cell.webp",
   "alt": "Mantis v25 against its original: +2.1% ROE, the copies +0.0% to +1.0%, beat the best by 1.1%",
   "say": "The numbers behind Beat by 1.1%.",
   "hots": [
    {
     "x": 774,
     "y": 362,
     "w": 96,
     "h": 28,
     "label": "Close",
     "r": 8,
     "to": "table"
    }
   ]
  },
  "one": {
   "img": "img/one.webp",
   "alt": "Mantis v25 ticked",
   "say": "Tick Mantis v2.",
   "hots": [
    {
     "x": 290,
     "y": 505,
     "w": 32,
     "h": 32,
     "label": "Select Mantis v2",
     "r": 8,
     "to": "two",
     "next": true
    },
    {
     "x": 290,
     "y": 360,
     "w": 32,
     "h": 32,
     "label": "Unselect Mantis v25",
     "r": 8,
     "to": "table"
    }
   ]
  },
  "two": {
   "img": "img/two.webp",
   "alt": "Two variants ticked; Compare in the bar",
   "say": "Press Compare.",
   "hots": [
    {
     "x": 394,
     "y": 843,
     "w": 89,
     "h": 32,
     "label": "Compare",
     "r": 16,
     "to": "compare",
     "next": true
    },
    {
     "x": 963,
     "y": 842,
     "w": 32,
     "h": 32,
     "label": "Clear selection",
     "r": 16,
     "to": "table"
    },
    {
     "x": 290,
     "y": 505,
     "w": 32,
     "h": 32,
     "label": "Unselect Mantis v2",
     "r": 8,
     "to": "one"
    }
   ]
  },
  "compare": {
   "img": "img/compare.webp",
   "alt": "Compare wrote the request into the agent panel",
   "say": "Press send.",
   "hots": [
    {
     "x": 1386,
     "y": 812,
     "w": 36,
     "h": 36,
     "label": "Send",
     "r": 18,
     "to": "compare-reply",
     "next": true
    }
   ]
  },
  "compare-reply": {
   "img": "img/compare-reply.webp",
   "alt": "The agent compares the two variants and says which to keep",
   "say": "The agent's answer.",
   "hots": []
  },
  "right": {
   "img": "img/right.webp",
   "alt": "The table scrolled to its row actions",
   "say": "Press the three dots on Mantis v25.",
   "hots": [
    {
     "x": 976,
     "y": 358,
     "w": 36,
     "h": 36,
     "label": "Actions for Mantis v25",
     "r": 18,
     "to": "menu",
     "next": true
    },
    {
     "x": 292,
     "y": 244,
     "w": 50,
     "h": 600,
     "label": "Scroll the table back",
     "r": 8,
     "to": "table"
    }
   ]
  },
  "menu": {
   "img": "img/menu.webp",
   "alt": "Row actions: Take it live, Private and more",
   "say": "Press Take it live.",
   "hots": [
    {
     "x": 833,
     "y": 399,
     "w": 170,
     "h": 32,
     "label": "Take it live",
     "r": 8,
     "to": "live-ask",
     "next": true
    },
    {
     "x": 833,
     "y": 495,
     "w": 170,
     "h": 32,
     "label": "Private",
     "r": 8,
     "to": "private"
    }
   ]
  },
  "private": {
   "img": "img/private.webp",
   "alt": "Private HyperSims comes with Advanced and Quant; results still rank under the username",
   "say": "Private is a plan perk.",
   "hots": [
    {
     "x": 535,
     "y": 514,
     "w": 181,
     "h": 44,
     "label": "Not now",
     "r": 22,
     "to": "right",
     "next": true
    }
   ]
  },
  "live-ask": {
   "img": "img/live-ask.webp",
   "alt": "Take it live wrote the request into the agent panel",
   "say": "Press send.",
   "hots": [
    {
     "x": 1386,
     "y": 812,
     "w": 36,
     "h": 36,
     "label": "Send",
     "r": 18,
     "to": "live-reply",
     "next": true
    }
   ]
  },
  "live-reply": {
   "img": "img/live-reply.webp",
   "alt": "The agent suggests an amount and waits for a yes",
   "say": "Jump to the end.",
   "hots": [
    {
     "x": 1389,
     "y": 754,
     "w": 36,
     "h": 36,
     "label": "Jump to latest",
     "r": 18,
     "to": "live-reply-end",
     "next": true
    }
   ]
  },
  "live-reply-end": {
   "img": "img/live-reply-end.webp",
   "alt": "Before it goes live: the amount, and securing the wallet",
   "say": "Nothing goes live without a yes.",
   "hots": []
  },
  "detail": {
   "img": "img/detail.webp",
   "alt": "Mantis v25: built with Claude, 7th of 60 in its batch, and how it did against its original",
   "say": "Press 1 of 60 variants.",
   "hots": [
    {
     "x": 426,
     "y": 721,
     "w": 93,
     "h": 24,
     "label": "1 of 60 variants: the idea",
     "r": 6,
     "to": "idea",
     "next": true
    },
    {
     "x": 1168,
     "y": 12,
     "w": 50,
     "h": 28,
     "label": "Files",
     "r": 14,
     "to": "files"
    },
    {
     "x": 911,
     "y": 692,
     "w": 73,
     "h": 28,
     "label": "Download fills",
     "r": 14,
     "to": "fills"
    },
    {
     "x": 278,
     "y": 4,
     "w": 44,
     "h": 44,
     "label": "Back to Simulations",
     "r": 22,
     "to": "table"
    }
   ]
  },
  "fills": {
   "img": "img/fills.webp",
   "alt": "Download fills: choose a period",
   "say": "Press Download CSV.",
   "hots": [
    {
     "x": 737,
     "y": 632,
     "w": 230,
     "h": 40,
     "label": "Download CSV",
     "r": 20,
     "to": "fills-csv",
     "next": true
    },
    {
     "x": 911,
     "y": 692,
     "w": 73,
     "h": 28,
     "label": "Close",
     "r": 14,
     "to": "detail"
    }
   ]
  },
  "fills-csv": {
   "img": "img/fills-csv.webp",
   "alt": "Preparing the CSV",
   "say": "Preparing the CSV.",
   "hots": [],
   "auto": {
    "to": "detail",
    "ms": 1800
   }
  },
  "files": {
   "img": "img/files.webp",
   "alt": "The strategy package the simulation runs, file by file",
   "say": "The code it runs.",
   "hots": [
    {
     "x": 1056,
     "y": 12,
     "w": 58,
     "h": 28,
     "label": "Scans",
     "r": 14,
     "to": "detail",
     "next": true
    }
   ]
  },
  "idea": {
   "img": "img/idea.webp",
   "alt": "The idea page: Senpi's read, the robust zone and the leader, then next moves",
   "say": "Press Run a tighter sweep.",
   "hots": [
    {
     "x": 324,
     "y": 640,
     "w": 308,
     "h": 44,
     "label": "Run a tighter sweep around the robust zone",
     "r": 22,
     "to": "sweep",
     "next": true
    }
   ]
  },
  "sweep": {
   "img": "img/sweep.webp",
   "alt": "The sweep request written into the agent panel",
   "say": "Press send.",
   "hots": [
    {
     "x": 1386,
     "y": 812,
     "w": 36,
     "h": 36,
     "label": "Send",
     "r": 18,
     "to": "sweep-reply",
     "next": true
    }
   ]
  },
  "sweep-reply": {
   "img": "img/sweep-reply.webp",
   "alt": "The agent proposes the next simulations of the same idea",
   "say": "The agent's proposal.",
   "hots": []
  },
  "grouped": {
   "img": "img/grouped.webp",
   "alt": "Grouped by strategy: the idea, then its variants",
   "say": "Collapse Mantis.",
   "hots": [
    {
     "x": 384,
     "y": 143,
     "w": 162,
     "h": 32,
     "label": "Group by strategy off",
     "r": 16,
     "to": "table"
    },
    {
     "x": 302,
     "y": 404,
     "w": 420,
     "h": 40,
     "label": "Collapse the Mantis strategy",
     "r": 10,
     "to": "collapsed",
     "next": true
    }
   ]
  },
  "collapsed": {
   "img": "img/collapsed.webp",
   "alt": "Mantis folded to one row",
   "say": "Expand it again.",
   "hots": [
    {
     "x": 302,
     "y": 404,
     "w": 420,
     "h": 40,
     "label": "Expand the Mantis strategy",
     "r": 10,
     "to": "grouped",
     "next": true
    },
    {
     "x": 492,
     "y": 189,
     "w": 72,
     "h": 28,
     "label": "Expand all",
     "r": 14,
     "to": "grouped"
    }
   ]
  },
  "cards": {
   "img": "img/cards.webp",
   "alt": "Card view: the same simulations with charts",
   "say": "Back to the table.",
   "hots": [
    {
     "x": 948,
     "y": 143,
     "w": 58,
     "h": 30,
     "label": "Table view",
     "r": 15,
     "to": "table",
     "next": true
    }
   ]
  },
  "sort": {
   "img": "img/sort.webp",
   "alt": "Sort options; Sharpe is the default",
   "say": "Press ROE.",
   "hots": [
    {
     "x": 756,
     "y": 216,
     "w": 118,
     "h": 32,
     "label": "Sort by ROE",
     "r": 8,
     "to": "by-return",
     "next": true
    }
   ]
  },
  "by-return": {
   "img": "img/by-return.webp",
   "alt": "Ranked by ROE; the order changes",
   "say": "Ranked by ROE.",
   "hots": [
    {
     "x": 790,
     "y": 143,
     "w": 90,
     "h": 32,
     "label": "Back to the Sharpe order",
     "r": 16,
     "to": "table"
    }
   ]
  },
  "live": {
   "img": "img/live.webp",
   "alt": "Live strategies, which trade real funds",
   "say": "Back to Simulations.",
   "hots": [
    {
     "x": 360,
     "y": 101,
     "w": 61,
     "h": 31,
     "label": "Simulations",
     "r": 8,
     "to": "table",
     "next": true
    }
   ]
  },
  "explorer": {
   "img": "img/explorer.webp",
   "alt": "Discover: everyone's HyperSims, with a Built with filter",
   "say": "Press Built with.",
   "hots": [
    {
     "x": 292,
     "y": 333,
     "w": 147,
     "h": 36,
     "label": "Built with",
     "r": 18,
     "to": "built",
     "next": true
    },
    {
     "x": 292,
     "y": 820,
     "w": 716,
     "h": 70,
     "label": "Scroll down to the list",
     "r": 12,
     "to": "explorer-list"
    }
   ]
  },
  "built": {
   "img": "img/built.webp",
   "alt": "Built with: Samurai, Claude, ChatGPT, Grok, Hermes, Muse",
   "say": "Press Claude.",
   "hots": [
    {
     "x": 299,
     "y": 462,
     "w": 216,
     "h": 41,
     "label": "Claude",
     "r": 10,
     "to": "built-claude",
     "next": true
    },
    {
     "x": 292,
     "y": 333,
     "w": 147,
     "h": 36,
     "label": "Close",
     "r": 18,
     "to": "explorer"
    }
   ]
  },
  "built-claude": {
   "img": "img/built-claude.webp",
   "alt": "Only HyperSims built with Claude",
   "say": "Ask Senpi about Breakout Rider.",
   "hots": [
    {
     "x": 863,
     "y": 405,
     "w": 89,
     "h": 36,
     "label": "Ask Senpi about Breakout Rider",
     "r": 18,
     "to": "fork",
     "next": true
    }
   ]
  },
  "explorer-list": {
   "img": "img/explorer-list.webp",
   "alt": "The full list of public HyperSims",
   "say": "Ask Senpi about Breakout Rider.",
   "hots": [
    {
     "x": 1300,
     "y": 682,
     "w": 34,
     "h": 34,
     "label": "Ask Senpi about Breakout Rider",
     "r": 17,
     "to": "fork",
     "next": true
    },
    {
     "x": 292,
     "y": 80,
     "w": 1060,
     "h": 60,
     "label": "Scroll back up",
     "r": 12,
     "to": "explorer"
    }
   ]
  },
  "fork": {
   "img": "img/fork.webp",
   "alt": "Ask Senpi wrote a question about that HyperSim into the agent panel",
   "say": "Someone else's setup, explained.",
   "hots": []
  }
 },
 "skip": {
  "to": "table",
  "label": "Skip to the table",
  "from": [
   "start",
   "asked",
   "sent",
   "q1",
   "a1",
   "q2",
   "a2",
   "card",
   "deploy-0",
   "deploy-1",
   "deploy-2",
   "deploy-3",
   "deploy-4",
   "started",
   "sim",
   "sims"
  ]
 }
};
