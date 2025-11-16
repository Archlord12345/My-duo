import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import React from "react";
import { Button } from "@/components/ui/button";

export default function page() {
  return (
    <div className="flex justify-center items-center h-screen">
      <Card>
        <CardHeader>
          <CardTitle>Register</CardTitle>
          <CardDescription>
            Welcome to DjangoMeet! please put your register details
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col space-y-4">
            <div className="flex flex-col space-y-2">
              <Label>Username</Label>
              <Input type="text" placeholder="johndoe" />
            </div>
            <div className="flex flex-col space-y-2">
              <Label>Email</Label>
              <Input type="email" placeholder="example@gmail.com" />
            </div>
            <div className="flex flex-col space-y-2">
              <Label>Password</Label>
              <Input type="password" placeholder="......." />
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col">
          <Button className="w-full">Register</Button>
          <p className="text-center text-sm mt-4">
            Vous avez deja un compte?{" "}
            <Link href={"/auth/login"} className="text-blue-500">
              Login
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
