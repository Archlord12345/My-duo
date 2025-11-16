"use client";

import { useState } from "react";
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  Phone,
  MessageSquare,
  Users,
  Settings,
} from "lucide-react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function MeetingPage() {
  const { meetingId } = useParams();
  const [isMicOn, setIsMicOn] = useState(true);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMeetingJoined, setIsMeetingJoined] = useState(false);

  const handleJoinMeeting = () => {
    setIsMeetingJoined(true);
  };

  if (!isMeetingJoined) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-100 dark:bg-gray-900">
        <Card className="w-full max-w-md p-6">
          <CardContent>
            <div className="relative mb-4">
              <div className="bg-gray-800 rounded-lg w-full h-64 flex items-center justify-center">
                {isCameraOn ? (
                  <p className="text-white">Camera preview</p>
                ) : (
                  <VideoOff className="w-16 h-16 text-white" />
                )}
              </div>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setIsMicOn(!isMicOn)}
                >
                  {isMicOn ? <Mic /> : <MicOff />}
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setIsCameraOn(!isCameraOn)}
                >
                  {isCameraOn ? <Video /> : <VideoOff />}
                </Button>
              </div>
            </div>
            <h2 className="text-2xl font-bold text-center mb-2">
              Ready to join?
            </h2>
            <p className="text-gray-500 dark:text-gray-400 text-center mb-6">
              Meeting ID: {meetingId}
            </p>
            <Button className="w-full" onClick={handleJoinMeeting}>
              Join Meeting
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white">
      <header className="flex items-center justify-between p-4 bg-gray-800">
        <h1 className="text-xl font-bold">DjangoMeet</h1>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon">
            <MessageSquare />
          </Button>
          <Button variant="ghost" size="icon">
            <Users />
          </Button>
          <Button variant="ghost" size="icon">
            <Settings />
          </Button>
        </div>
      </header>
      <main className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
        <div className="md:col-span-2 bg-gray-800 rounded-lg flex items-center justify-center">
          <p>Main video screen</p>
        </div>
        <div className="bg-gray-800 rounded-lg p-4 flex flex-col gap-4">
          <div className="bg-gray-700 rounded-lg flex-1"></div>
          <div className="bg-gray-700 rounded-lg flex-1"></div>
          <div className="bg-gray-700 rounded-lg flex-1"></div>
        </div>
      </main>
      <footer className="flex items-center justify-center p-4 bg-gray-800 gap-4">
        <Button variant="ghost" size="icon" onClick={() => setIsMicOn(!isMicOn)}>
          {isMicOn ? <Mic /> : <MicOff />}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCameraOn(!isCameraOn)}
        >
          {isCameraOn ? <Video /> : <VideoOff />}
        </Button>
        <Button variant="destructive" size="icon">
          <Phone />
        </Button>
      </footer>
    </div>
  );
}
