import React, { useState } from "react";
import styled from "styled-components";
import TextInput from "./TextInput";
import Button from "./Button";
import { UserSignUp } from "../api";

const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;
const Title = styled.div`
  font-size: clamp(28px, 3vw, 34px);
  font-weight: 800;
  color: #17233a;
  letter-spacing: -1.4px;
  line-height: 1.1;
`;
const Span = styled.div`
  font-size: 16px;
  font-weight: 400;
  color: #748197;
  line-height: 1.55;
  margin-top: 9px;
`;
const Fields = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;

  & > div:not(:last-child) > label {
    padding: 0 2px 3px;
    color: #4b5a70;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.45px;
  }

  & > div:not(:last-child) > div {
    box-sizing: border-box;
    min-height: 50px;
    padding: 12px 15px;
    border: 1px solid #dfe6ef;
    border-radius: 12px;
    background: #f9fbfe;
    transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
  }

  & > div:not(:last-child) > div:focus-within {
    border-color: #4285f4;
    background: #fff;
    box-shadow: 0 0 0 4px rgba(66, 133, 244, 0.12);
  }

  input {
    color: #17233a;
    font-size: 14px;
  }

  input::placeholder {
    color: #a0acbc;
  }

  svg {
    color: #75849a;
    cursor: pointer;
  }
`;
const Submit = styled.div`
  width: 100%;
  margin-top: 3px;

  & > div {
    box-sizing: border-box;
    width: 100%;
    height: 54px;
    min-height: 54px;
    padding: 12px 18px;
    border: 0;
    border-radius: 13px;
    background: linear-gradient(110deg, #1468e8, #438dff);
    box-shadow: 0 12px 25px rgba(33, 113, 231, 0.24);
    font-size: 15px;
    font-weight: 750;
    letter-spacing: 0.15px;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  & > div:hover {
    transform: translateY(-2px);
    box-shadow: 0 16px 30px rgba(33, 113, 231, 0.3);
  }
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
        <Title>Start your next chapter</Title>
        <Span>Create your account and make every workout count.</Span>
      </div>
      <Fields>
        <TextInput
          label="Full name"
          placeholder="Your name"
          value={name}
          handelChange={(e) => setName(e.target.value)}
        />
        <TextInput
          label="Email Address"
          placeholder="you@example.com"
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
        <Submit>
          <Button
            text="Create account"
            onClick={handelSignUp}
            isLoading={loading}
            isDisabled={loading}
          />
        </Submit>
      </Fields>
    </Container>
  );
};

export default SignUp;
