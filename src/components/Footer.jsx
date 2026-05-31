export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-border-subtle w-full py-12 mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-start px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto gap-gutter">
        <div className="flex flex-col gap-4">
          <p className="font-body-md text-body-md text-text-muted max-w-xs">
            © 2024 Namgyel&apos;s Blog. Built for the modern architect.
          </p>
        </div>
        <nav className="flex flex-col md:flex-row gap-6 md:gap-8 mt-8 md:mt-0">
          {["RSS Feed", "Github", "Newsletter", "Privacy Policy"].map((item) => (
            <a
              key={item}
              href="#"
              className="font-label-caps text-label-caps text-text-muted hover:text-on-surface transition-colors ease-in-out duration-200"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
