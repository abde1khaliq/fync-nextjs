"use client";

import { Box, Button, Flex, Text, Image, Link } from "@chakra-ui/react";
import { signIn } from "next-auth/react";
import { FaApple, FaGoogle } from "react-icons/fa";
import FormInputs from "./FormInputs";

const RegisterPage = () => {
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
        <Flex direction="column" align="center" mb={6}>
          <Image
            w="48px"
            h="48px"
            src="https://i.postimg.cc/PJZQ5bKg/fync-logo.png"
            alt="Fync Logo"
            mb={3}
          />
          <Text fontSize="xl" mb={1}>
            Create an account
          </Text>
          <Text fontSize="sm" color="gray.500">
            Get started with Fync today
          </Text>
        </Flex>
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
            _dark={{ bg: "transparent", borderColor: "whiteAlpha.200" }}
            _hover={{
              bg: "gray.50",
              _dark: { bg: "whiteAlpha.100" },
            }}
          >
            <Flex align="center" gap={2}>
              <FaGoogle size={16} />
              <span>Continue with Google</span>
            </Flex>
          </Button>

          <Button
            onClick={() => signIn("apple")}
            w="100%"
            variant="outline"
            size="sm"
            fontSize="sm"
            fontWeight="500"
            borderRadius="md"
            border="1px solid"
            borderColor="gray.200"
            _dark={{ bg: "transparent", borderColor: "whiteAlpha.200" }}
            _hover={{
              bg: "gray.50",
              _dark: { bg: "whiteAlpha.100" },
            }}
          >
            <Flex align="center" gap={2}>
              <FaApple size={16} />
              <span>Continue with Apple</span>
            </Flex>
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

        <Text fontSize="sm" textAlign="center" color="gray.600">
          Already have an account?{" "}
          <Link
            href="/login"
            color="blue.500"
            cursor="pointer"
            _hover={{ textDecoration: "underline" }}
          >
            Sign in
          </Link>
        </Text>
      </Box>
    </Flex>
  );
};

export default RegisterPage;
