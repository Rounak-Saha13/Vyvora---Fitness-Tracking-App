import React, { useState } from "react";
import styled from "styled-components";
import TextInput from "./TextInput";
import Button from "./Button";
import { UserSignUp } from "../api";

const Container = styled.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 36px;
`;
const Title = styled.div`
  font-size: 30px;
  font-weight: 800;
  color: ${({ theme }) => theme.text_primary};
`;
const Span = styled.div`
  font-size: 16px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_secondary + 90};
`;

const SignUp = ({ onNotify, onSignUpSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const validateInputs = () => {
    if (!name || !email || !password) {
      onNotify("Please fill in all fields.", "error");
      return false;
    }
    return true;
  };

  const handelSignUp = async () => {
    if (!validateInputs()) return;

    setLoading(true);
    try {
      await UserSignUp({ name, email, password });
      onNotify("Account created successfully. Please sign in to continue.", "success");
      onSignUpSuccess();
    } catch (error) {
      const status = error.response && error.response.status;
      const message =
        status === 409
          ? "An account with that email already exists. Please sign in."
          : status >= 500
            ? "The server or database is unavailable. Please try again later."
            : error.response?.data?.message || "Sign-up was not successful. Please try again.";
      onNotify(message, "error");
    } finally {
      setLoading(false);
    }
  };
  return (
    <Container>
      <div>
        <Title>Create New Account 👋</Title>
        <Span>Please enter details to create a new account</Span>
      </div>
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexDirection: "column",
        }}
      >
        <TextInput
          label="Full name"
          placeholder="Enter your full name"
          value={name}
          handelChange={(e) => setName(e.target.value)}
        />
        <TextInput
          label="Email Address"
          placeholder="Enter your email address"
          value={email}
          handelChange={(e) => setEmail(e.target.value)}
        />
        <TextInput
          label="Password"
          placeholder="Enter your password"
          password
          value={password}
          handelChange={(e) => setPassword(e.target.value)}
        />
        <Button
          text="SignUp"
          onClick={handelSignUp}
          isLoading={loading}
          isDisabled={loading}
        />
      </div>
    </Container>
  );
};

export default SignUp;
