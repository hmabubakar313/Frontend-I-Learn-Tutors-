import {
  CheckCheck,
  MessageCircle,
  MoreVertical,
  Paperclip,
  Phone,
  Search,
  Send,
  Smile,
  Video,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { mockMessages, mockTutors } from "../data/mock";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";

const MessagingSystem = () => {
  const { user } = useAuth();
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState(mockMessages);
  const [newMessage, setNewMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const messagesEndRef = useRef(null);

  // Create chat conversations from messages
  const conversations = React.useMemo(() => {
    const convos = {};
    messages.forEach((message) => {
      const partnerId =
        message.senderType === "student"
          ? message.receiverId
          : message.senderId;
      const partnerName =
        message.senderType === "student"
          ? message.senderName
          : mockTutors.find((t) => t.id === message.senderId)?.name ||
            "Unknown";

      if (!convos[partnerId]) {
        convos[partnerId] = {
          id: partnerId,
          name: partnerName,
          type: message.senderType === "student" ? "tutor" : "student",
          lastMessage: message.message,
          timestamp: message.timestamp,
          unread: Math.floor(Math.random() * 3),
          online: Math.random() > 0.5,
          messages: [],
        };
      }
      convos[partnerId].messages.push(message);

      // Update last message if this is more recent
      if (new Date(message.timestamp) > new Date(convos[partnerId].timestamp)) {
        convos[partnerId].lastMessage = message.message;
        convos[partnerId].timestamp = message.timestamp;
      }
    });

    // Sort messages within each conversation
    Object.values(convos).forEach((convo) => {
      convo.messages.sort(
        (a, b) => new Date(a.timestamp) - new Date(b.timestamp),
      );
    });

    return Object.values(convos).sort(
      (a, b) => new Date(b.timestamp) - new Date(a.timestamp),
    );
  }, [messages]);

  const filteredConversations = conversations.filter((convo) =>
    convo.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [selectedChat]);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedChat) return;

    const message = {
      id: Date.now().toString(),
      senderId: user.id,
      receiverId: selectedChat.id,
      message: newMessage,
      timestamp: new Date().toISOString(),
      senderName: user.name,
      senderType: user.userType,
    };

    setMessages((prev) => [...prev, message]);
    setNewMessage("");

    // Simulate response after 2 seconds
    setTimeout(() => {
      const response = {
        id: (Date.now() + 1).toString(),
        senderId: selectedChat.id,
        receiverId: user.id,
        message: getAutoResponse(newMessage),
        timestamp: new Date().toISOString(),
        senderName: selectedChat.name,
        senderType: selectedChat.type,
      };
      setMessages((prev) => [...prev, response]);
    }, 2000);
  };

  const getAutoResponse = () => {
    const responses = [
      "Thanks for your message! I'll get back to you shortly.",
      "That's a great question! Let me prepare a detailed explanation for you.",
      "I appreciate you reaching out. I'll review this and respond soon.",
      "Perfect! I'll look into this and provide you with comprehensive help.",
      "Great to hear from you! I'll make sure to address all your concerns.",
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;

    if (diff < 60000) return "Just now";
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h`;
    return date.toLocaleDateString();
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Messages</h1>
        <p className="text-gray-600">
          Connect with your tutors and get instant help
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[700px]">
        {/* Conversations List */}
        <Card className="lg:col-span-1">
          <CardHeader className="border-b">
            <CardTitle className="flex items-center">
              <MessageCircle className="w-5 h-5 mr-2" />
              Conversations
            </CardTitle>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-0 max-h-[500px] overflow-y-auto">
              {filteredConversations.length === 0 ? (
                <div className="p-6 text-center text-gray-500">
                  <MessageCircle className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p>No conversations yet</p>
                  <p className="text-sm">Start by messaging a tutor!</p>
                </div>
              ) : (
                filteredConversations.map((conversation) => (
                  <button
                    key={conversation.id}
                    onClick={() => setSelectedChat(conversation)}
                    className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition-colours ${
                      selectedChat?.id === conversation.id
                        ? "bg-blue-50 border-r-4 border-r-blue-600"
                        : ""
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Avatar className="w-10 h-10">
                          <AvatarImage
                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${conversation.name}`}
                          />
                          <AvatarFallback>
                            {conversation.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        {conversation.online && (
                          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <div className="font-medium text-gray-900 truncate">
                            {conversation.name}
                          </div>
                          <div className="text-xs text-gray-500">
                            {formatTimestamp(conversation.timestamp)}
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-600 truncate max-w-[150px]">
                            {conversation.lastMessage}
                          </div>
                          {conversation.unread > 0 && (
                            <Badge
                              variant="destructive"
                              className="text-xs px-2 py-1"
                            >
                              {conversation.unread}
                            </Badge>
                          )}
                        </div>
                        <Badge variant="outline" className="text-xs mt-1">
                          {conversation.type === "tutor" ? "Tutor" : "Student"}
                        </Badge>
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Chat Window */}
        <Card className="lg:col-span-2 flex flex-col">
          {selectedChat ? (
            <>
              {/* Chat Header */}
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Avatar className="w-10 h-10">
                        <AvatarImage
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${selectedChat.name}`}
                        />
                        <AvatarFallback>
                          {selectedChat.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      {selectedChat.online && (
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                      )}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">
                        {selectedChat.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {selectedChat.online ? "Online" : "Last seen recently"}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Phone className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Video className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              {/* Messages */}
              <CardContent className="flex-1 overflow-y-auto p-4 space-y-4">
                {selectedChat.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.senderType === user.userType
                        ? "justify-end"
                        : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[70%] ${
                        message.senderType === user.userType
                          ? "order-2"
                          : "order-1"
                      }`}
                    >
                      <div
                        className={`p-3 rounded-2xl ${
                          message.senderType === user.userType
                            ? "bg-blue-600 text-white ml-2"
                            : "bg-gray-100 text-gray-800 mr-2"
                        }`}
                      >
                        <div className="break-words">{message.message}</div>
                      </div>
                      <div
                        className={`text-xs text-gray-500 mt-1 flex items-center ${
                          message.senderType === user.userType
                            ? "justify-end"
                            : "justify-start"
                        }`}
                      >
                        <span>{formatTimestamp(message.timestamp)}</span>
                        {message.senderType === user.userType && (
                          <CheckCheck className="w-3 h-3 ml-1 text-blue-500" />
                        )}
                      </div>
                    </div>

                    <Avatar
                      className={`w-8 h-8 ${
                        message.senderType === user.userType
                          ? "order-1 mr-2"
                          : "order-2 ml-2"
                      }`}
                    >
                      <AvatarImage
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${message.senderName}`}
                      />
                      <AvatarFallback
                        className={
                          message.senderType === user.userType
                            ? "bg-blue-600 text-white"
                            : "bg-gray-300"
                        }
                      >
                        {message.senderName.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </CardContent>

              {/* Message Input */}
              <div className="border-t p-4">
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    <Paperclip className="w-4 h-4" />
                  </Button>
                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type your message..."
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    className="flex-1"
                  />
                  <Button variant="ghost" size="sm">
                    <Smile className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <MessageCircle className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  Select a conversation
                </h3>
                <p className="text-gray-600">
                  Choose a conversation from the list to start messaging
                </p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default MessagingSystem;
