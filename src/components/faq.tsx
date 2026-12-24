"use client";

import { Collapse } from "antd";
import { AntdShell } from "./antd-shell";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <AntdShell>
      <Collapse
        size="large"
        defaultActiveKey={["0"]}
        items={items.map((f, i) => ({
          key: String(i),
          label: <span className="font-semibold">{f.q}</span>,
          children: <p className="max-w-[65ch] text-base leading-relaxed">{f.a}</p>,
          forceRender: true,
        }))}
      />
    </AntdShell>
  );
}
