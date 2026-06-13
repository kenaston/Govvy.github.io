import { Link } from "react-router-dom";
import { categoryMap } from "../data/categories";
import type { CategoryId } from "../data/types";

interface Props {
  id: CategoryId;
  asLink?: boolean;
}

function hexToRgba(hex: string, alpha: number): string {
  const v = hex.replace("#", "");
  const r = parseInt(v.slice(0, 2), 16);
  const g = parseInt(v.slice(2, 4), 16);
  const b = parseInt(v.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function CategoryBadge({ id, asLink = false }: Props) {
  const cat = categoryMap[id];
  if (!cat) return null;

  const style = {
    backgroundColor: hexToRgba(cat.accent, 0.12),
    color: cat.accent,
  };

  const content = (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-tight"
      style={style}
    >
      {cat.name}
    </span>
  );

  if (asLink) {
    return (
      <Link to={`/category/${cat.id}`} className="transition hover:opacity-80">
        {content}
      </Link>
    );
  }
  return content;
}
