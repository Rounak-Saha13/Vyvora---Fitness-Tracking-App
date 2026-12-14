import React, { useState } from "react";
import styled from "styled-components";
import LogoImage from "../utils/Images/Logo.png";
import AuthImage from "../utils/Images/AuthImage.jpg";
import SignUpImage from "../utils/Images/Sign Up.jpg";
import SignIn from "../components/SignIn";
import SignUp from "../components/SignUp";

const Container = styled.main`
  flex: 1;
  box-sizing: border-box;
  min-height: max(680px, calc(100vh - 24px));
  width: 100%;
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(420px, 0.92fr);
  gap: 12px;
  padding: 12px;
  background: #edf2f8;

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    padding: 0;
    background: #f5f8fc;
  }
`;

const VisualPanel = styled.section`
  box-sizing: border-box;
  position: relative;
  min-height: 100%;
  overflow: hidden;
  isolation: isolate;
  border-radius: 26px;
  background: #101b2c;

  @media (max-width: 900px) {
    display: none;
  }
`;

const Image = styled.img`
  position: absolute;
  inset: 0;
  z-index: -2;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: ${({ $signUp }) => ($signUp ? "center top" : "center")};
`;

const ImageOverlay = styled.div`
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(180deg, rgba(7, 16, 29, 0.48) 0%, transparent 36%),
    linear-gradient(0deg, rgba(7, 16, 29, 0.92) 0%, rgba(7, 16, 29, 0.08) 72%);
`;

const Brand = styled.div`
  position: absolute;
  top: 34px;
  left: 38px;
  display: flex;
  align-items: center;
  gap: 12px;
  color: #fff;
  font-size: 21px;
  font-weight: 800;
  letter-spacing: -0.5px;
`;

const Logo = styled.img`
  width: 48px;
  height: 48px;
  object-fit: contain;
  filter: drop-shadow(0 6px 16px rgba(0, 0, 0, 0.26));
`;

const HeroCopy = styled.div`
  position: absolute;
  right: clamp(28px, 5vw, 72px);
  bottom: clamp(38px, 7vh, 78px);
  left: clamp(28px, 5vw, 72px);
  color: #fff;
`;

const Eyebrow = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 9px;
  padding: 9px 13px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 999px;
  background: rgba(15, 25, 42, 0.34);
  color: #d7f6ff;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.6px;
  text-transform: uppercase;
  backdrop-filter: blur(12px);

  &::before {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #7fffd0;
    box-shadow: 0 0 14px #7fffd0;
    content: "";
  }
`;

const HeroTitle = styled.h1`
  max-width: 620px;
  margin: 22px 0 14px;
  font-size: clamp(42px, 5.2vw, 72px);
  font-weight: 800;
  line-height: 0.99;
  letter-spacing: -3.2px;

  span {
    color: #83f0cf;
  }
`;

const HeroDescription = styled.p`
  max-width: 430px;
  margin: 0;
  color: rgba(255, 255, 255, 0.78);
  font-size: 16px;
  line-height: 1.7;
`;

const MomentumCard = styled.div`
  position: absolute;
  right: 32px;
  top: 34px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px 16px;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 16px;
  background: rgba(13, 25, 40, 0.56);
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  backdrop-filter: blur(14px);

  span {
    display: block;
    margin-bottom: 3px;
    color: #9af4d6;
    font-size: 10px;
    letter-spacing: 1.1px;
    text-transform: uppercase;
  }

  strong {
    font-size: 13px;
    font-weight: 700;
  }

  @media (max-width: 1100px) {
    display: none;
  }
`;

const Right = styled.section`
  box-sizing: border-box;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 0;
  padding: clamp(20px, 4vw, 58px);
  overflow-y: auto;
  border: 1px solid #e6ecf4;
  border-radius: 26px;
  background:
    radial-gradient(ellipse at 92% 6%, rgba(83, 163, 255, 0.11), transparent 28%),
    radial-gradient(ellipse at 8% 94%, rgba(90, 225, 190, 0.1), transparent 26%),
    #f9fbfe;

  @media (max-width: 900px) {
    padding: 28px 20px;
    border: 0;
    border-radius: 0;
  }
`;

const MobileBrand = styled.div`
  display: none;
  align-items: center;
  gap: 10px;
  align-self: flex-start;
  margin: 0 auto 24px;
  color: #17233a;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.5px;

  img {
    width: 40px;
    height: 40px;
    object-fit: contain;
  }

  @media (max-width: 900px) {
    display: flex;
    width: min(100%, 470px);
  }
`;

const FormCard = styled.div`
  box-sizing: border-box;
  width: min(100%, 470px);
  padding: clamp(26px, 3.2vw, 42px);
  border: 1px solid rgba(218, 227, 239, 0.9);
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.92);
  box-shadow:
    0 26px 70px rgba(24, 48, 82, 0.09),
    0 4px 14px rgba(24, 48, 82, 0.04);
  backdrop-filter: blur(18px);

  @media (max-width: 480px) {
    padding: 24px 20px;
    border-radius: 20px;
  }
`;

const FormFooter = styled.div`
  margin-top: 21px;
  color: #68758a;
  font-size: 14px;
  line-height: 1.6;
  text-align: center;
`;

const SwitchButton = styled.button`
  padding: 0;
  border: 0;
  background: transparent;
  color: #1264d8;
  cursor: pointer;
  font: inherit;
  font-weight: 750;

  &:hover {
    color: #074ba8;
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  &:focus-visible {
    outline: 3px solid rgba(18, 100, 216, 0.28);
    outline-offset: 3px;
    border-radius: 3px;
  }
`;

const LegalNote = styled.div`
  margin-top: 22px;
  color: #91a0b2;
  font-size: 11px;
  text-align: center;
`;

const Authentication = ({ onNotify }) => {
  const [isSignUp, setIsSignUp] = useState(false);

  return (
    <Container>
      <VisualPanel aria-label={isSignUp ? "Start your fitness journey" : "Vyvora fitness"}>
        <Image
          src={isSignUp ? SignUpImage : AuthImage}
          alt=""
          $signUp={isSignUp}
        />
        <ImageOverlay />
        <Brand>
          <Logo src={LogoImage} alt="" />
          Vyvora
        </Brand>
        <HeroCopy>
          <Eyebrow>
            {isSignUp ? "Start your journey" : "Make your next move"}
          </Eyebrow>
          <HeroTitle>
            {isSignUp ? (
              <>
                Start strong.
                <br />
                Stay in your <span>flow.</span>
              </>
            ) : (
              <>
                Build strength.
                <br />
                Find your <span>flow.</span>
              </>
            )}
          </HeroTitle>
          <HeroDescription>
            {isSignUp
              ? "Create a routine that fits your life, celebrate every small win, and keep moving forward."
              : "A little more movement today. A stronger, more confident you tomorrow. Your journey starts here."}
          </HeroDescription>
        </HeroCopy>
        <MomentumCard>
          <div aria-hidden="true">✦</div>
          <div>
            <span>{isSignUp ? "Your first step" : "Every rep counts"}</span>
            <strong>
              {isSignUp ? "Progress starts with you." : "Progress, at your pace."}
            </strong>
          </div>
        </MomentumCard>
      </VisualPanel>

      <Right>
        <MobileBrand>
          <img src={LogoImage} alt="" />
          Vyvora
        </MobileBrand>
        <FormCard>
          {!isSignUp ? (
            <SignIn onNotify={onNotify} />
          ) : (
            <SignUp
              onNotify={onNotify}
              onSignUpSuccess={() => setIsSignUp(false)}
            />
          )}
        </FormCard>
        <FormFooter>
          {isSignUp ? "Already have an account? " : "New to Vyvora? "}
          <SwitchButton
            type="button"
            onClick={() => setIsSignUp((wasSignUp) => !wasSignUp)}
          >
            {isSignUp ? "Sign in" : "Create your account"}
          </SwitchButton>
        </FormFooter>
        <LegalNote>Move well. Feel stronger. Keep showing up.</LegalNote>
      </Right>
    </Container>
  );
};

export default Authentication;
