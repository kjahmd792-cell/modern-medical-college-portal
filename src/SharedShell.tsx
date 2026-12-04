import type { ReactNode } from "react";

type SharedShellProps = {
  containerClass: string;
  headerClass: string;
  headerMarkup: string;
  mainClass: string;
  mainContent: ReactNode;
  footerClass: string;
  footerMarkup: string;
};

export function SharedHeader({ className, html }: { className: string; html: string }) {
  return <header className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function SharedFooter({ className, html }: { className: string; html: string }) {
  return <footer className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function SharedShell({
  containerClass,
  headerClass,
  headerMarkup,
  mainClass,
  mainContent,
  footerClass,
  footerMarkup,
}: SharedShellProps) {
  return (
    <div className={containerClass}>
      <SharedHeader className={headerClass} html={headerMarkup} />
      <main className={mainClass}>{mainContent}</main>
      <SharedFooter className={footerClass} html={footerMarkup} />
    </div>
  );
}
