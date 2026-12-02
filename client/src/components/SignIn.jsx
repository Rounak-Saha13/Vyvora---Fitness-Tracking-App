import React, { useState } from "react";
import styled from "styled-components";
import TextInput from "./TextInput";
import Button from "./Button";
import { UserSignIn } from "../api";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../redux/reducers/userSlice";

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
        <Title>Welcome to Vyvora </Title>
        <Span>Please login with your details here</Span>
      </div>
      <div
        style={{
          display: "flex",
          gap: "20px",
          flexDirection: "column",
        }}
      >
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
          text="SignIn"
          onClick={handelSignIn}
          isLoading={loading}
          isDisabled={loading}
        />
      </div>
    </Container>
  );
};

export default SignIn;
