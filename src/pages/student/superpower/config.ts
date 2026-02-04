import type { FunctionComponent, SVGProps } from "react";
import AIBot from "@/assets/icons/avatar/ai-bot.svg?react";
import UserAvatar from "@/assets/icons/avatar/user-avatar.svg?react";

export interface ChatBoxProps {
  chats: {
    sender: string;
    message: string;
    image: FunctionComponent<SVGProps<SVGSVGElement>>;
    time: string;
    isSeen?: boolean;
    link?: string;
    link_title?: string;
    link_description?: string;
    list?: string;
    id: number;
  }[];
}
export const chatsKeys: ChatBoxProps["chats"] = [
  {
    id: 1,
    message: "message",
    list: "list",
    time: "time",
    isSeen: false,
    image: AIBot,
    sender: "admin",
  },
  {
    id: 2,
    message: "message",
    link: "link",
    link_title: "link_title",
    link_description: "link_description",
    time: "time",
    image: UserAvatar,
    isSeen: false,
    sender: "user",
  },
  {
    id: 3,
    message: "message",
    time: "time",
    isSeen: true,
    image: AIBot,
    sender: "admin",
  },
];
