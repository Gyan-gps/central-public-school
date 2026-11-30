import { ANNOUNCEMENT_TEXT } from "@/lib/constants/navigation";

export function AnnouncementBar() {
  return (
    <div className="announcement">
      <div className="container">{ANNOUNCEMENT_TEXT}</div>
    </div>
  );
}