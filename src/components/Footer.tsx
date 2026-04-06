const Footer = () => (
  <footer className="border-t border-border py-12 px-4">
    <div className="container max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-xs">O</span>
        </div>
        <span className="font-semibold text-sm">OPS COMPASS</span>
        <span className="text-muted-foreground text-sm ml-2">by UAC of Nigeria PLC</span>
      </div>
      <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} OpsFlow AI Copilot. All rights reserved.</p>
    </div>
  </footer>
);

export default Footer;
