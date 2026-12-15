export const serviceVisual: Record<string, { cover: string; feature: string; icons: string[] }> = {
  "/osveshenie": {
    cover: "/media/covers/osveshenie.webp",
    feature: "/media/features/osveshenie.webp",
    icons: ["group_team_people", "key_full_construction", "electricity_plug", "treaty", "e-mail_email_contact"],
  },
  "/electromontazh": {
    cover: "/media/covers/electromontazh.webp",
    feature: "/media/features/electromontazh.webp",
    icons: ["watch_clock_time", "key_full_construction", "site_code_coding", "4wed_heart", "coins_money_benefit_cost"],
  },
  "/electrozapravka": {
    cover: "/media/covers/electrozapravka.webp",
    feature: "/media/features/electrozapravka.webp",
    icons: ["worker", "guarantee_check", "key_full_construction", "electricity_plug", "coins_money_benefit_cost"],
  },
  "/automation": {
    cover: "/media/covers/automation.webp",
    feature: "/media/features/automation.webp",
    icons: ["watch_clock_time", "electricity_plug", "it_programmer_developer", "social_networks", "key_full_construction"],
  },
  "/zazemlenie": {
    cover: "/media/covers/zazemlenie.webp",
    feature: "/media/features/zazemlenie.webp",
    icons: ["quality", "watch_clock_time", "5ev_magic", "profession_teacher", "key_full_construction"],
  },
  "/videonabludenie": {
    cover: "/media/covers/videonabludenie.webp",
    feature: "/media/features/videonabludenie.webp",
    icons: ["support_consultant", "key_full_construction", "measurement_ruler", "treaty", "guarantee_check"],
  },
};

export function perkIcon(name: string) {
  return `/media/icons/perks/${name}.svg`;
}
