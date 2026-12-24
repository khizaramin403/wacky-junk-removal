"use client";

import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";

/** Wrap only the parts that use Ant Design, so other pages don't load it. */
export function AntdShell({ children }: { children: React.ReactNode }) {
  return (
    <AntdRegistry>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#b92f2f",
            colorText: "#0f0101",
            borderRadius: 5,
            fontFamily: "var(--font-rubik), sans-serif",
            fontSize: 16,
          },
        }}
      >
        {children}
      </ConfigProvider>
    </AntdRegistry>
  );
}
