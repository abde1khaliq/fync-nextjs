"use client";

import SideBar from "@/components/Chat/SideBar";
import Loader from "@/components/Misc/Loader";
import { Box, Flex } from "@chakra-ui/react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";


export default function RootLayout({ children }: { children: ReactNode }) {
  const { status } = useSession();
  const router = useRouter();

  if (status === "loading") {
    return <Loader />;
  }

  if (status === "unauthenticated") {
    router.push("/login");
    return null;
  }

  return (
    <>
      <Box w="100%" h="100vh" bg="accentD">
        <Flex flexDir={"row"}>
          <SideBar />
          {children}
        </Flex>
      </Box>
    </>
  );
}
