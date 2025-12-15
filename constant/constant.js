const itsMinerDocs = {
  id: "itsminer",
  title: "ItsMiner",
  topics: [
    {
      id: "0",
      title: "Overview",
      items: [
        {
          id: "0.1",
          title: "Login to ItsMiner",
          description:
            "Login to ItsMiner using your phone number or username through the website https://ops.itsminer.com",
          image: "overview/login.png"
        },
        {
          id: "0.2",
          title: "Multi-mine Information Summary",
          description:
            "The first page after logging in is the multi mine information summary page, including the number of miners, computing power, miner status, electricity consumption, etc.",
          image: "overview/summary.png"
        },
        {
          id: "0.3",
          title: "Configuration Purpose",
          description:
            "Configuration is used to configure the basic attributes.",
          image: "overview/config-purpose.png"
        },
        {
          id: "0.4",
          title: "Global Configuration Settings",
          description:
            "In the Configuration page, you can set parameters or rules that affect the global system, such as time zone, users and permissions, monitor rules, etc.",
          image: "overview/global-config.png"
        },
        {
          id: "0.5",
          title: "Monitor Page Usage",
          description:
            "The Monitor page is a daily working page. You can select the mining site in the upper left corner.",
          image: "overview/monitor-page.png"
        },
        {
          id: "0.6",
          title: "Mining Site Dashboard",
          description:
            "The default display is the dashboard page of the mining site.",
          image: "overview/dashboard.png"
        },
        {
          id: "0.7",
          title: "Backend Data Scanning",
          description:
            "All data is scanned by the backend every 5 minutes. The scanning progress and countdown of each monitoring server can be seen in the upper left corner.",
          image: "overview/backend-scan.png"
        },
        {
          id: "0.8",
          title: "Automatic Page Refresh",
          description:
            "You can also set automatic page refresh.",
          image: "overview/auto-refresh.png"
        },
        {
          id: "0.9",
          title: "Start Guide",
          description:
            "In the upper right corner, you can open the Start Guide to gradually configure and use the system.",
          image: "overview/start-guide.png"
        },
        {
          id: "0.10",
          title: "Guide Step Help",
          description:
            "Clicking on each step of the guide will bring up corresponding help information.",
          image: "overview/guide-help.png"
        },
        {
          id: "0.11",
          title: "Language Switch",
          description:
            "Switch between Chinese and English.",
          image: "overview/language-switch.png"
        },
        {
          id: "0.12",
          title: "Failure Alert Subscription",
          description:
            "You can subscribe to some major mine failure alerts.",
          image: "overview/alerts.png"
        },
        {
          id: "0.13",
          title: "Alert Notifications",
          description:
            "Alerts will be sent to your email and Telegram.",
          image: "overview/notifications.png"
        },
        {
          id: "0.14",
          title: "Help Bar",
          description:
            "Click on the Help icon to open the help bar.",
          image: "overview/help-bar.png"
        },
        {
          id: "0.15",
          title: "Contextual Help",
          description:
            "When help information matches the current page, step prompts will be displayed. Help content is continuously updated.",
          image: "overview/context-help.png"
        },
        {
          id: "0.16",
          title: "Operation & Maintenance Modules",
          description:
            "The first half of the menu includes dashboard, worker list, operations, sitemap, mining pool configuration, and data management. These are mainly used for miner operation and maintenance.",
          image: "overview/operations-menu.png"
        },
        {
          id: "0.17",
          title: "Management Modules",
          description:
            "The latter half of the menu includes revenue, electricity, assets, and team modules used for mining site operation and management.",
          image: "overview/management-menu.png"
        },
        {
          id: "0.18",
          title: "Quick Action Icons",
          description:
            "The four icons on the right side of the menu are entry points for operation records, temporary tasks, repair tasks, and batch configuration tools.",
          image: "overview/quick-actions.png"
        }
      ]
    },
    {
      id: "1",
      title: "Initial Configuration",
      description: "Steps to set up ItsMiner for first-time use",
      items: [
        {
          id: "1.1",
          title: "Register Account",
          description: "Register an account on the login page using https://ops.itsminer.com",
          image: "config/register.png"
        },
        {
          id: "1.2",
          title: "Create or Join Mining Farm",
          description: "On first login, create a new mining farm or join an existing one by entering the farm ID and waiting for admin approval.",
          image: "config/farm-setup.png"
        },
        {
          id: "1.3",
          title: "Create New Mining Farm",
          description: "Enter the mining farm name, location, and time zone to create a new farm, then click to enter it.",
          image: "config/new-farm.png"
        },
        {
          id: "1.4",
          title: "Start Guide Introduction",
          description: "System automatically opens the configuration interface with a Start Guide. Click guide items to view help and configure step by step.",
          image: "config/start-guide.png"
        },
        {
          id: "1.5",
          title: "Quick Configuration Option",
          description: "You can quickly complete the minimum configuration first and gradually improve other settings later.",
          image: "config/quick-config.png"
        },
        {
          id: "1.6",
          title: "Global Configuration Settings",
          description: "Set global parameters such as time zone, users and permissions, and monitor rules. Ensure the time zone is correct.",
          image: "config/global-settings.png"
        },
        {
          id: "1.7",
          title: "Configure Monitor Server",
          description: "Configure the monitor server, IP segments, and monitoring rules by clicking the Monitor block.",
          image: "config/monitor-server.png"
        },
        {
          id: "1.8",
          title: "Add Monitor Hardware",
          description: "Click Add Monitor to add hardware monitors. Software monitoring is available for testing but not recommended for long-term use.",
          image: "config/monitor-hardware.png"
        },
        {
          id: "1.9",
          title: "Set IP Segments",
          description: "Enter IP segments for the monitor server. ItsMiner will start scanning miner status approximately every 5 minutes.",
          image: "config/ip-segments.png"
        },
        {
          id: "1.10",
          title: "Configure Miner Passwords",
          description: "If miners use non-factory passwords, configure the passwords here.",
          image: "config/miner-passwords.png"
        },
        {
          id: "1.11",
          title: "Set Monitor Rules",
          description: "Configure monitoring rules for each miner model, including the two top priority rules.",
          image: "config/monitor-rules.png"
        }
      ]
    },
    {
      id: "2",
      title: "User and Permission Management",
      description: "Manage users, roles, and permissions within a mining farm",
      items: []
    },
    {
      id: "3",
      title: "Auto Maintenance",
      description: "Automated maintenance and repair procedures",
      items: []
    },
    {
      id: "4",
      title: "Mining Monitoring and Faulty Handling",
      description: "Monitor mining operations and handle equipment failures",
      items: []
    },
    {
      id: "5",
      title: "Sitemap and Inspection",
      description: "Site layout management and inspection procedures",
      items: []
    },
    {
      id: "6",
      title: "Client Management",
      description: "Manage mining clients and customer relationships",
      items: []
    },
    {
      id: "7",
      title: "Asset Management",
      description: "Track and manage mining equipment assets",
      items: []
    },
    {
      id: "8",
      title: "Team and Duty Management",
      description: "Organize team schedules and duty assignments",
      items: []
    },
    {
      id: "9",
      title: "Load Control",
      description: "Control mining load based on various parameters",
      items: [
        {
          id: "9.1",
          title: "Load Control by Electric Price",
          description: "Automatically adjust mining load based on electricity pricing",
          image: "load/electric-price.png"
        },
        {
          id: "9.2",
          title: "Load Control by Curtailment Signal",
          description: "Respond to grid curtailment signals for load reduction",
          image: "load/curtailment-signal.png"
        },
        {
          id: "9.3",
          title: "Load Control by Time",
          description: "Schedule mining operations based on time periods",
          image: "load/time-control.png"
        },
        {
          id: "9.4",
          title: "Load Control by Smart Plug",
          description: "Use smart plugs for granular load control",
          image: "load/smart-plug.png"
        }
      ]
    }
  ]
};

export { itsMinerDocs };