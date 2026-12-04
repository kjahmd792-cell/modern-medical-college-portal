type SharedShellProps = {
  containerClass: string;
  headerClass: string;
  headerMarkup: string;
  mainMarkup: string;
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
  mainMarkup,
  footerClass,
  footerMarkup,
}: SharedShellProps) {
  return (
    <div className={containerClass}>
      <SharedHeader className={headerClass} html={headerMarkup} />
      <main dangerouslySetInnerHTML={{ __html: mainMarkup }} />
      <SharedFooter className={footerClass} html={footerMarkup} />
    </div>
  );
}
