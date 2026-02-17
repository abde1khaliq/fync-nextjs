"use client";

import { Box, Button, Field, Flex, Input, InputGroup } from "@chakra-ui/react";
import RegisterFormSchema from "@/app/lib/schemas/registeration";
import { zodResolver } from "@hookform/resolvers/zod";
import { LockIcon, Mail, User2 } from "lucide-react";
import { useForm } from "react-hook-form";
import z from "zod";
import AxClient from "@/app/services/AxiosClient";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

type Form = z.infer<typeof RegisterFormSchema>;

const FormInputs = () => {
  const router = useRouter();
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<Form>({
    resolver: zodResolver(RegisterFormSchema),
    mode: "onChange",
  });

  const OnRegister = async (data: Form) => {
    try {
      const response = await AxClient.post("/register", data);

      if (response.status === 201) {
        // Automatically sign in the new user
        const result = await signIn("credentials", {
          redirect: false,
          email: data.email,
          password: data.password,
        });

        if (result?.error) {
          console.error("Login failed:", result.error);
        } else {
          console.log("Login success:", result);
          router.push("/me");
        }
      } else {
        console.error("Registration failed:", response.data);
      }
    } catch (err) {
      console.error("Error during registration:", err);
    }
  };

  return (
    <>
      <Flex direction="column" gap={3} mb={4}>
        {/* First Name Input */}
        <Box>
          <Field.Root required>
            <Field.Label>
              First Name <Field.RequiredIndicator />
            </Field.Label>
            <InputGroup startElement={<User2 size={"15px"} />}>
              <Input
                placeholder="Enter your first Name"
                pl={9}
                size="sm"
                fontSize="sm"
                borderRadius="md"
                bg="gray.50"
                _dark={{ bg: "gray.800", borderColor: "whiteAlpha.200" }}
                border="1px solid"
                borderColor="gray.200"
                _focus={{
                  borderColor: "blue.400",
                  bg: "white",
                  _dark: { bg: "gray.700", borderColor: "blue.400" },
                }}
                _hover={{
                  borderColor: "gray.300",
                  _dark: { borderColor: "whiteAlpha.300" },
                }}
                {...register("first_name")}
              />
            </InputGroup>
            {errors.first_name && (
              <Field.ErrorText>{errors.first_name.message}</Field.ErrorText>
            )}
          </Field.Root>
        </Box>

        {/* Last Name Input */}
        <Box>
          <Field.Root required>
            <Field.Label>
              Last Name <Field.RequiredIndicator />
            </Field.Label>
            <InputGroup startElement={<User2 size={"15px"} />}>
              <Input
                placeholder="Enter your last Name"
                pl={9}
                size="sm"
                fontSize="sm"
                borderRadius="md"
                bg="gray.50"
                _dark={{ bg: "gray.800", borderColor: "whiteAlpha.200" }}
                border="1px solid"
                borderColor="gray.200"
                _focus={{
                  borderColor: "blue.400",
                  bg: "white",
                  _dark: { bg: "gray.700", borderColor: "blue.400" },
                }}
                _hover={{
                  borderColor: "gray.300",
                  _dark: { borderColor: "whiteAlpha.300" },
                }}
                {...register("last_name")}
              />
            </InputGroup>
            {errors.last_name && (
              <Field.ErrorText>{errors.last_name.message}</Field.ErrorText>
            )}
          </Field.Root>
        </Box>

        {/* Username Input */}
        <Box>
          <Field.Root required>
            <Field.Label>
              Username <Field.RequiredIndicator />
            </Field.Label>
            <InputGroup startElement={<User2 size={"15px"} />}>
              <Input
                placeholder="Enter your Username"
                pl={9}
                size="sm"
                fontSize="sm"
                borderRadius="md"
                bg="gray.50"
                _dark={{ bg: "gray.800", borderColor: "whiteAlpha.200" }}
                border="1px solid"
                borderColor="gray.200"
                _focus={{
                  borderColor: "blue.400",
                  bg: "white",
                  _dark: { bg: "gray.700", borderColor: "blue.400" },
                }}
                _hover={{
                  borderColor: "gray.300",
                  _dark: { borderColor: "whiteAlpha.300" },
                }}
                {...register("username")}
              />
            </InputGroup>
            {errors.username && (
              <Field.ErrorText>{errors.username.message}</Field.ErrorText>
            )}
          </Field.Root>
        </Box>

        {/* Email Input */}
        <Box>
          <Field.Root required>
            <Field.Label>
              Email <Field.RequiredIndicator />
            </Field.Label>
            <InputGroup startElement={<Mail size={"15px"} />}>
              <Input
                type="email"
                placeholder="Enter your Email"
                pl={9}
                size="sm"
                fontSize="sm"
                borderRadius="md"
                bg="gray.50"
                _dark={{ bg: "gray.800", borderColor: "whiteAlpha.200" }}
                border="1px solid"
                borderColor="gray.200"
                _focus={{
                  borderColor: "blue.400",
                  bg: "white",
                  _dark: { bg: "gray.700", borderColor: "blue.400" },
                }}
                _hover={{
                  borderColor: "gray.300",
                  _dark: { borderColor: "whiteAlpha.300" },
                }}
                {...register("email")}
              />
            </InputGroup>
            {errors.email && (
              <Field.ErrorText>{errors.email.message}</Field.ErrorText>
            )}
          </Field.Root>
        </Box>

        {/* Password Input */}
        <Box>
          <Field.Root required>
            <Field.Label>
              Password <Field.RequiredIndicator />
            </Field.Label>
            <InputGroup startElement={<LockIcon size={"15px"} />}>
              <Input
                type="password"
                placeholder="Enter your password"
                pl={9}
                size="sm"
                fontSize="sm"
                borderRadius="md"
                bg="gray.50"
                _dark={{ bg: "gray.800", borderColor: "whiteAlpha.200" }}
                border="1px solid"
                borderColor="gray.200"
                _focus={{
                  borderColor: "blue.400",
                  bg: "white",
                  _dark: { bg: "gray.700", borderColor: "blue.400" },
                }}
                _hover={{
                  borderColor: "gray.300",
                  _dark: { borderColor: "whiteAlpha.300" },
                }}
                {...register("password")}
              />
            </InputGroup>
            <Field.HelperText>
              We'll never ask you for your password again.
            </Field.HelperText>
            {errors.password && (
              <Field.ErrorText>{errors.password.message}</Field.ErrorText>
            )}
          </Field.Root>
        </Box>
      </Flex>

      <Button
        onClick={handleSubmit(OnRegister)}
        w="100%"
        colorScheme="blue"
        size="sm"
        fontSize="sm"
        borderRadius="md"
        mb={4}
        transition="all 0.2s"
      >
        Create Account
      </Button>
    </>
  );
};

export default FormInputs;
