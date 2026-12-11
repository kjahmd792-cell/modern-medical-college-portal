import type { ReactNode } from "react";
import { SharedFooter as ReactSharedFooter, SharedHeader as ReactSharedHeader } from "./SharedChrome";

type SharedShellProps = {
  page?: string;
  containerClass: string;
  headerClass: string;
  headerMarkup: string;
  mainClass: string;
  mainContent?: ReactNode;
  mainMarkup?: string;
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
  page,
  containerClass,
  headerClass,
  headerMarkup,
  mainClass,
  mainContent,
  mainMarkup,
  footerClass,
  footerMarkup,
}: SharedShellProps) {
  return (
    <div className={containerClass}>
      {page ? <ReactSharedHeader page={page} /> : <SharedHeader className={headerClass} html={headerMarkup} />}
      {mainMarkup !== undefined ? (
        <main className={mainClass} dangerouslySetInnerHTML={{ __html: mainMarkup }} />
      ) : (
        <main className={mainClass}>{mainContent}</main>
      )}
      {page ? <ReactSharedFooter page={page} /> : <SharedFooter className={footerClass} html={footerMarkup} />}
    </div>
  );
}
