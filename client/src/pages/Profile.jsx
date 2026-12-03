import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Avatar } from "@mui/material";
import {
  ArrowForwardRounded,
  LockResetRounded,
  PersonOutlineRounded,
  SaveRounded,
  ShieldRounded,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { updateUserProfile } from "../api";
import { updateProfile as updateProfileInStore } from "../redux/reducers/userSlice";

const Page = styled.main`
  flex: 1;
  min-height: 100%;
  padding: 38px 24px 64px;
  background:
    radial-gradient(circle at 8% 0, rgba(37, 99, 235, 0.08), transparent 260px),
    #f5f8fc;

  @media (max-width: 640px) {
    padding: 24px 14px 42px;
  }
`;

const Wrapper = styled.div`
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
`;

const PageHeader = styled.div`
  margin-bottom: 26px;
`;

const Eyebrow = styled.div`
  margin-bottom: 8px;
  color: #2563eb;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
`;

const Heading = styled.h1`
  margin: 0;
  color: #172033;
  font-size: clamp(29px, 4vw, 38px);
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.05em;
`;

const Subtitle = styled.p`
  margin: 9px 0 0;
  color: #64748b;
  font-size: 14px;
  line-height: 1.65;
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(250px, 0.78fr) minmax(0, 1.5fr);
  align-items: start;
  gap: 20px;

  @media (max-width: 820px) {
    grid-template-columns: 1fr;
  }
`;

const SummaryCard = styled.aside`
  padding: 26px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 24px;
  color: #ffffff;
  background:
    radial-gradient(circle at 100% 0, rgba(147, 197, 253, 0.24), transparent 190px),
    linear-gradient(145deg, #17233c, #1d4ed8);
  box-shadow: 0 20px 44px rgba(37, 69, 130, 0.2);
`;

const SummaryAvatar = styled(Avatar)`
  && {
    width: 92px;
    height: 92px;
    margin-bottom: 20px;
    border: 3px solid rgba(255, 255, 255, 0.66);
    color: #1d4ed8;
    background: #dbeafe;
    font-size: 28px;
    font-weight: 800;
  }
`;

const SummaryName = styled.h2`
  margin: 0;
  overflow-wrap: anywhere;
  font-size: 23px;
  font-weight: 800;
  letter-spacing: -0.035em;
`;

const SummaryEmail = styled.p`
  margin: 6px 0 22px;
  overflow-wrap: anywhere;
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
`;

const SecureNote = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 9px;
  padding: 12px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 14px;
  color: rgba(255, 255, 255, 0.8);
  background: rgba(15, 23, 42, 0.2);
  font-size: 11px;
  line-height: 1.5;

  svg {
    flex: 0 0 auto;
    color: #bfdbfe;
    font-size: 17px;
  }
`;

const FormColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const Panel = styled.section`
  padding: 24px;
  border: 1px solid #e6edf6;
  border-radius: 22px;
  background: #ffffff;
  box-shadow: 0 14px 34px rgba(35, 55, 92, 0.07);

  @media (max-width: 520px) {
    padding: 19px;
  }
`;

const PanelHeading = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 21px;
`;

const PanelIcon = styled.div`
  width: 42px;
  height: 42px;
  flex: 0 0 42px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  color: #2563eb;
  background: #eff6ff;
`;

const PanelTitle = styled.h3`
  margin: 0;
  color: #172033;
  font-size: 16px;
  font-weight: 800;
`;

const PanelDescription = styled.p`
  margin: 3px 0 0;
  color: #94a3b8;
  font-size: 11px;
  line-height: 1.5;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const Field = styled.label`
  display: flex;
  flex-direction: column;
  gap: 7px;
  color: #475569;
  font-size: 11px;
  font-weight: 700;
`;

const Input = styled.input`
  box-sizing: border-box;
  width: 100%;
  min-height: 44px;
  padding: 0 12px;
  border: 1px solid #dfe7f1;
  border-radius: 12px;
  outline: none;
  color: #26344d;
  background: #fbfdff;
  font: inherit;
  font-size: 13px;
  font-weight: 500;
  transition: border-color 150ms ease, box-shadow 150ms ease;

  &:focus {
    border-color: #60a5fa;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.11);
  }

  &::placeholder {
    color: #a0aec0;
  }
`;

const ImagePreview = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 11px 12px;
  border: 1px dashed #dbe5f1;
  border-radius: 14px;
  color: #64748b;
  background: #f8fbff;
  font-size: 11px;
  line-height: 1.5;
`;

const PreviewAvatar = styled(Avatar)`
  && {
    width: 42px;
    height: 42px;
    flex: 0 0 42px;
    color: #2563eb;
    background: #dbeafe;
    font-size: 13px;
    font-weight: 800;
  }
`;

const SaveButton = styled.button`
  min-height: 43px;
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 0 16px;
  border: 0;
  border-radius: 12px;
  color: #ffffff;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  box-shadow: 0 8px 18px rgba(37, 99, 235, 0.2);
  font: inherit;
  font-size: 12px;
  font-weight: 800;
  cursor: pointer;
  transition: transform 160ms ease, box-shadow 160ms ease;

  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 11px 22px rgba(37, 99, 235, 0.27);
  }

  &:disabled {
    cursor: wait;
    opacity: 0.65;
  }
`;

const getInitials = (name) => {
  const parts = (name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

const Profile = ({ onNotify }) => {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.user.currentUser);
  const [name, setName] = useState(currentUser?.name || "");
  const [imageUrl, setImageUrl] = useState(currentUser?.img || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);
  const initials = getInitials(name || currentUser?.name);

  useEffect(() => {
    setName(currentUser?.name || "");
    setImageUrl(currentUser?.img || "");
  }, [currentUser?.img, currentUser?.name]);

  const saveProfile = async (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      onNotify("Name cannot be empty.", "error");
      return;
    }

    setSavingProfile(true);
    try {
      const token = localStorage.getItem("vyvora-app-token");
      const response = await updateUserProfile(token, {
        name: trimmedName,
        img: imageUrl.trim() || null,
      });
      dispatch(updateProfileInStore(response.data.user));
      onNotify("Profile updated successfully.", "success");
    } catch (error) {
      onNotify(
        error.response?.data?.message || error.message || "Could not update your profile.",
        "error"
      );
    } finally {
      setSavingProfile(false);
    }
  };

  const savePassword = async (event) => {
    event.preventDefault();
    if (newPassword.length < 8) {
      onNotify("New password must be at least 8 characters.", "error");
      return;
    }
    if (newPassword !== confirmPassword) {
      onNotify("New password and confirmation do not match.", "error");
      return;
    }

    setSavingPassword(true);
    try {
      const token = localStorage.getItem("vyvora-app-token");
      await updateUserProfile(token, {
        currentPassword,
        newPassword,
      });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      onNotify("Password updated successfully.", "success");
    } catch (error) {
      onNotify(
        error.response?.data?.message || error.message || "Could not update your password.",
        "error"
      );
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <Page>
      <Wrapper>
        <PageHeader>
          <Eyebrow>Your account</Eyebrow>
          <Heading>Profile settings</Heading>
          <Subtitle>Keep your profile current and your account secure.</Subtitle>
        </PageHeader>

        <Layout>
          <SummaryCard>
            <SummaryAvatar src={imageUrl || undefined} alt={name || "Profile"}>
              {initials}
            </SummaryAvatar>
            <SummaryName>{name || "Your profile"}</SummaryName>
            <SummaryEmail>{currentUser?.email || "Signed-in account"}</SummaryEmail>
            <SecureNote>
              <ShieldRounded />
              Your profile details are only changed after you save them.
            </SecureNote>
          </SummaryCard>

          <FormColumn>
            <Panel>
              <PanelHeading>
                <PanelIcon>
                  <PersonOutlineRounded />
                </PanelIcon>
                <div>
                  <PanelTitle>Personal details</PanelTitle>
                  <PanelDescription>Update your name and profile image.</PanelDescription>
                </div>
              </PanelHeading>

              <Form onSubmit={saveProfile}>
                <Field>
                  Display name
                  <Input
                    autoComplete="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Your name"
                    required
                  />
                </Field>
                <Field>
                  Profile image link
                  <Input
                    type="url"
                    value={imageUrl}
                    onChange={(event) => setImageUrl(event.target.value)}
                    placeholder="https://example.com/your-photo.jpg"
                  />
                </Field>
                <ImagePreview>
                  <PreviewAvatar src={imageUrl || undefined} alt="">
                    {initials}
                  </PreviewAvatar>
                  <span>
                    Your avatar initials update automatically when you change
                    your name. Add an image link to use a photo instead.
                  </span>
                </ImagePreview>
                <SaveButton type="submit" disabled={savingProfile}>
                  <SaveRounded fontSize="small" />
                  {savingProfile ? "Saving..." : "Save profile"}
                  {!savingProfile && <ArrowForwardRounded fontSize="small" />}
                </SaveButton>
              </Form>
            </Panel>

            <Panel>
              <PanelHeading>
                <PanelIcon>
                  <LockResetRounded />
                </PanelIcon>
                <div>
                  <PanelTitle>Change password</PanelTitle>
                  <PanelDescription>
                    Confirm your current password before choosing a new one.
                  </PanelDescription>
                </div>
              </PanelHeading>

              <Form onSubmit={savePassword}>
                <Field>
                  Current password
                  <Input
                    type="password"
                    autoComplete="current-password"
                    value={currentPassword}
                    onChange={(event) => setCurrentPassword(event.target.value)}
                    placeholder="Enter your current password"
                    required
                  />
                </Field>
                <Field>
                  New password
                  <Input
                    type="password"
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(event) => setNewPassword(event.target.value)}
                    placeholder="At least 8 characters"
                    minLength={8}
                    required
                  />
                </Field>
                <Field>
                  Confirm new password
                  <Input
                    type="password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    placeholder="Re-enter your new password"
                    minLength={8}
                    required
                  />
                </Field>
                <SaveButton type="submit" disabled={savingPassword}>
                  <LockResetRounded fontSize="small" />
                  {savingPassword ? "Updating..." : "Update password"}
                </SaveButton>
              </Form>
            </Panel>
          </FormColumn>
        </Layout>
      </Wrapper>
    </Page>
  );
};

export default Profile;
