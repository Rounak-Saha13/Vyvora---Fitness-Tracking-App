import React, { useState } from "react";
import styled from "styled-components";
import TextInput from "./TextInput";
import Button from "./Button";
import { UserSignIn } from "../api";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/reducers/userSlice";

const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 28px;
`;
const Title = styled.div`
  font-size: clamp(29px, 3vw, 35px);
  font-weight: 800;
  color: #17233a;
  letter-spacing: -1.5px;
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
  gap: 17px;

  & > div:not(:last-child) > label {
    padding: 0 2px 3px;
    color: #4b5a70;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.45px;
  }

  & > div:not(:last-child) > div {
    box-sizing: border-box;
    min-height: 52px;
    padding: 13px 15px;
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

const SignIn = ({ onNotify }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const validateInputs = () => {
    if (!email || !password) {
      onNotify("Please fill in all fields.", "error");
      return false;
    }
    return true;
  };

  const handelSignIn = async () => {
    if (!validateInputs()) return;

    setLoading(true);
    try {
      const res = await UserSignIn({ email, password });
      onNotify("Signed in successfully.", "success");
      dispatch(loginSuccess(res.data));
    } catch (error) {
      const status = error.response && error.response.status;
      const message =
        status === 404
          ? "No account was found with that email. Please sign up."
          : status === 403
            ? "Incorrect password. Please try again."
            : status >= 500
              ? "The server or database is unavailable. Please try again later."
              : error.response?.data?.message || "Sign-in was not successful. Please try again.";
      onNotify(message, "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <div>
        <Title>Welcome back</Title>
        <Span>Your next win is only a sign-in away.</Span>
      </div>
      <Fields>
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
            text="Sign in"
            onClick={handelSignIn}
            isLoading={loading}
            isDisabled={loading}
          />
        </Submit>
      </Fields>
    </Container>
  );
};

export default SignIn;
