import LoginFormSchema from "@/app/lib/schemas/signin";
import { Box, Button, Field, Flex, Input, InputGroup } from "@chakra-ui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { LockIcon, Mail } from "lucide-react";
import { signIn } from "next-auth/react";
import { useForm } from "react-hook-form";
import z from "zod";

type Form = z.infer<typeof LoginFormSchema>;

const FormInputs = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Form>({
    resolver: zodResolver(LoginFormSchema),
    mode: "onChange",
  });

  const onLogin = async (data: Form) => {
    const result = signIn("credentials", {
      redirect: true,
      email: data.email,
      password: data.password,
      callbackUrl: "/me",
    });
  };
  return (
    <>
      <Flex direction="column" gap={3} mb={4}>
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
            {errors.password && (
              <Field.ErrorText>{errors.password.message}</Field.ErrorText>
            )}
          </Field.Root>
        </Box>
      </Flex>

      <Button
        onClick={handleSubmit(onLogin)}
        w="100%"
        colorScheme="blue"
        size="sm"
        fontSize="sm"
        borderRadius="md"
        mb={4}
        transition="all 0.2s"
      >
        Sign In
      </Button>
    </>
  );
};

export default FormInputs;
