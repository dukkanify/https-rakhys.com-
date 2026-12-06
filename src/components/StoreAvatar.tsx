import { getStore } from "@/data/stores";

export function StoreAvatar({
  storeId,
  size = 20,
}: {
  storeId: string;
  size?: number;
}) {
  const store = getStore(storeId);
  if (!store) return null;

  return (
    <span
      className="inline-flex items-center justify-center rounded-full text-[10px] font-semibold text-white ring-1 ring-white"
      style={{
        width: size,
        height: size,
        backgroundColor: store.color,
      }}
      title={store.name.en}
    >
      {store.initial}
    </span>
  );
}
