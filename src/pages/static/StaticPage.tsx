import { createElement, useEffect, type ReactNode } from "react";

type StaticNode = { tag: string; props: Record<string, unknown>; children: Array<StaticNode | string> };

function renderNode(node: StaticNode | string, key: string): ReactNode {
  if (typeof node === "string") return node;
  return createElement(node.tag, { ...node.props, key }, ...node.children.map((child, index) => renderNode(child, `${key}-${index}`)));
}

export function StaticPage({ page, content }: { page: string; content: StaticNode[] }) {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "/site.js?v=4";
    script.dataset.legacyScript = page;
    document.body.appendChild(script);
    return () => script.remove();
  }, [page]);

  return <>{content.map((node, index) => renderNode(node, `${page}-${index}`))}</>;
}
