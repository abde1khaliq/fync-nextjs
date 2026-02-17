"use client";

import { Box, Button, Flex, Text, Image, Link } from "@chakra-ui/react";
import { signIn } from "next-auth/react";
import { FaApple, FaGoogle } from "react-icons/fa";
import FormInputs from "./FormInputs";

const LoginPage = () => {
  return (
    <Flex
      minH="100vh"
      align="center"
      justify="center"
      bg="gray.50"
      _dark={{ bg: "gray.800" }}
      fontFamily="Inter"
      px={4}
    >
      <Box
        w="100%"
        maxW="400px"
        bg="white"
        _dark={{ bg: "gray.900", borderColor: "whiteAlpha.200" }}
        borderRadius="lg"
        border="1px solid"
        borderColor="gray.200"
        p={6}
      >
        {/* Logo & Title */}
        <Flex direction="column" align="center" mb={6}>
          <Image
            w="48px"
            h="48px"
            src="https://i.postimg.cc/PJZQ5bKg/fync-logo.png"
            alt="Fync Logo"
            mb={3}
          />
          <Text fontSize="xl" mb={1}>
            Welcome back
          </Text>
          <Text fontSize="sm" color="gray.500">
            Sign in to continue to Fync
          </Text>
        </Flex>

        {/* Social Login Buttons */}
        <Flex direction="column" gap={2} mb={4}>
          <Button
            onClick={() => signIn("google")}
            w="100%"
            variant="outline"
            size="sm"
            fontSize="sm"
            fontWeight="500"
            borderRadius="md"
            border="1px solid"
            borderColor="gray.200"
            _dark={{ borderColor: "whiteAlpha.200" }}
            _hover={{
              bg: "gray.50",
              _dark: { bg: "whiteAlpha.100" },
            }}
          >
            <FaGoogle size={16} />
            Continue with Google
          </Button>

          <Button
            w="100%"
            variant="outline"
            size="sm"
            fontSize="sm"
            fontWeight="500"
            borderRadius="md"
            border="1px solid"
            borderColor="gray.200"
            _dark={{ borderColor: "whiteAlpha.200" }}
            _hover={{
              bg: "gray.50",
              _dark: { bg: "whiteAlpha.100" },
            }}
          >
            <FaApple size={16} /> Continue with Apple
          </Button>
        </Flex>

        {/* Divider */}
        <Flex align="center" gap={3} mb={4}>
          <Box
            flex={1}
            h="1px"
            bg="gray.200"
            _dark={{ bg: "whiteAlpha.200" }}
          />
          <Text fontSize="xs" color="gray.500" fontWeight="500">
            OR
          </Text>
          <Box
            flex={1}
            h="1px"
            bg="gray.200"
            _dark={{ bg: "whiteAlpha.200" }}
          />
        </Flex>

        <FormInputs />

        {/* Sign Up Link */}
        <Text fontSize="sm" textAlign="center" color="gray.600">
          Don't have an account?{" "}
          <Link
            href="/register"
            color="blue.500"
            cursor="pointer"
            _hover={{ textDecoration: "underline" }}
          >
            Sign up
          </Link>
        </Text>
      </Box>
    </Flex>
  );
};

export default LoginPage;
