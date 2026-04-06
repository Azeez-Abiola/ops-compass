const Footer = () => (
  <footer className="border-t border-border py-12 px-4">
    <div className="container max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-1">
        <img src="/1879-logo.png" alt="Ops Compass Logo" className="h-12 w-auto object-contain" />
        <span className="font-semibold text-sm">Ops Compass</span>
        <span className="text-muted-foreground text-sm ml-2">by UAC of Nigeria PLC</span>
      </div>
      <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} OpsFlow AI Copilot. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
