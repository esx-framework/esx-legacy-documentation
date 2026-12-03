export default {
  index: {
    title: "Introduction",
  },
  tools: "Tools",
  novonode: {
    title: (
      <span className="novonode-meta-title">
        <span className="novonode-meta-icon" aria-hidden="true" />
        <span>Do you need a server?</span>
        <span className="novonode-meta-arrow">↗</span>
      </span>
    ),
    href: "https://novonode.com/games/fivem/?utm_source=docs&utm_medium=partner&utm_campaign=esx&utm_content=left-sidebar-cta",
  },
  esx_core: "ESX: Legacy (Core)",
  esx_addons: "ESX: Legacy (Addons)",
  contact: {
    title: "Website",
    type: "page",
    href: "https://esx-framework.org/",
    newWindow: true,
  },
  tutorial: "Tutorials",
  troubleshoot: "Common Issues",

// Rent a Server heading
  rent_server: {
    type: "separator",
    title: (
      <span className="novonode-section-title">
        Rent a Server
      </span>
    ),
  },

  // FiveM Hosting
  fivem_hosting: {
    title: (
      <span className="novonode-hosting-link">
        FiveM Server Hosting
      </span>
    ),
    href: " https://novonode.com/games/fivem/?utm_source=docs&utm_medium=partner&utm_campaign=esx&utm_content=left-sidebar-fivem",
  },

  // Dedicated Servers
  dedicated_servers: {
    title: (
      <span className="novonode-hosting-link">
        Dedicated Servers
      </span>
    ),
    href: "https://novonode.com/dedicated/?utm_source=docs&utm_medium=partner&utm_campaign=esx&utm_content=left-sidebar-dedicated",
  },

  // Recommended Hosting Provider
  hosting_provider: {
    type: "separator",
    title: (
      <a
        className="novonode-provider"
        href="https://novonode.com/games/fivem/?utm_source=docs&utm_medium=partner&utm_campaign=esx&utm_content=left-sidebar-logo"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          src="/novonode-logo.png"
          alt="NovoNode"
          className="novonode-provider-logo"
        />
        <span className="novonode-provider-text">
          Recommended Hosting Provider
        </span>
      </a>
    ),
  },
};
