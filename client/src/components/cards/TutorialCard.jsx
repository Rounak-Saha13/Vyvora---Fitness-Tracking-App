import React, { useState } from "react";
import styled from "styled-components";
import {
  Visibility,
  Edit,
  Delete,
  Save,
  Close,
  PlayArrow,
} from "@mui/icons-material";

const Card = styled.div`
  width: 330px;
  background: ${({ theme }) => theme.card};
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0px 5px 18px rgba(0, 0, 0, 0.15);
  transition: 0.3s;

  &:hover {
    transform: translateY(-6px);
  }
`;

const Thumbnail = styled.img`
  width: 100%;
  height: 190px;
  object-fit: cover;
`;

const Body = styled.div`
  padding: 16px;
`;

const Title = styled.div`
  font-size: 20px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;

const Description = styled.div`
  margin-top: 10px;
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
`;

const Category = styled.div`
  display: inline-block;
  margin-top: 14px;
  padding: 6px 12px;
  border-radius: 20px;
  background: ${({ theme }) => theme.primary + "20"};
  color: ${({ theme }) => theme.primary};
  font-size: 13px;
`;

const ActionBar = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 18px;
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;

  padding: 8px 12px;
  border: none;
  border-radius: 8px;

  cursor: pointer;
  font-weight: 500;

  background: ${({ color }) => color};
  color: white;

  transition: 0.3s;

  &:hover {
    opacity: 0.9;
  }
`;

const Input = styled.input`
  width: 100%;
  margin-bottom: 12px;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.text_secondary + "40"};
  outline: none;
`;

const TextArea = styled.textarea`
  width: 100%;
  resize: none;
  margin-bottom: 12px;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.text_secondary + "40"};
  outline: none;
`;

const WatchButton = styled.a`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;

  text-decoration: none;

  margin-top: 18px;

  background: ${({ theme }) => theme.primary};
  color: white;

  padding: 12px;
  border-radius: 10px;
`;

const DeleteBox = styled.div`
  padding: 15px;
`;

const DeleteTitle = styled.div`
  font-size: 18px;
  font-weight: 600;
`;

const DeleteText = styled.div`
  margin: 10px 0 20px;
  color: ${({ theme }) => theme.text_secondary};
`;

const TutorialCard = ({
  tutorial,
  onUpdate,
  onDelete,
}) => {
  const [mode, setMode] = useState("normal");

  const [form, setForm] = useState({
    title: tutorial.title,
    description: tutorial.description,
    category: tutorial.category,
    thumbnail: tutorial.thumbnail,
    videoUrl: tutorial.videoUrl,
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    if (
      !form.title ||
      !form.description ||
      !form.category ||
      !form.thumbnail ||
      !form.videoUrl
    ) {
      alert("Please fill all fields");
      return;
    }

    await onUpdate(tutorial._id, form);

    setMode("normal");
  };

  const handleDelete = async () => {
    await onDelete(tutorial._id);
  };

    // ===================== DELETE MODE =====================
  if (mode === "delete") {
    return (
      <Card>
        <DeleteBox>
          <DeleteTitle>Delete Tutorial?</DeleteTitle>

          <DeleteText>
            Are you sure you want to delete <b>{tutorial.title}</b>?
            <br />
            This action cannot be undone.
          </DeleteText>

          <ActionBar>
            <ActionButton
              color="#6c757d"
              onClick={() => setMode("normal")}
            >
              <Close fontSize="small" />
              Cancel
            </ActionButton>

            <ActionButton
              color="#dc3545"
              onClick={handleDelete}
            >
              <Delete fontSize="small" />
              Delete
            </ActionButton>
          </ActionBar>
        </DeleteBox>
      </Card>
    );
  }

  // ===================== EDIT MODE =====================
  if (mode === "edit") {
    return (
      <Card>
        <Body>
          <Title>Edit Tutorial</Title>

          <Input
            name="title"
            placeholder="Title"
            value={form.title}
            onChange={handleChange}
          />

          <TextArea
            rows={3}
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
          />

          <Input
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
          />

          <Input
            name="thumbnail"
            placeholder="Thumbnail URL"
            value={form.thumbnail}
            onChange={handleChange}
          />

          <Input
            name="videoUrl"
            placeholder="Video URL"
            value={form.videoUrl}
            onChange={handleChange}
          />

          <ActionBar>
            <ActionButton
              color="#6c757d"
              onClick={() => setMode("normal")}
            >
              <Close fontSize="small" />
              Cancel
            </ActionButton>

            <ActionButton
              color="#198754"
              onClick={handleSave}
            >
              <Save fontSize="small" />
              Save
            </ActionButton>
          </ActionBar>
        </Body>
      </Card>
    );
  }

  // ===================== VIEW MODE =====================
  if (mode === "view") {
    return (
      <Card>
        <Thumbnail src={tutorial.thumbnail} />

        <Body>
          <Title>{tutorial.title}</Title>

          <Description>
            {tutorial.description}
          </Description>

          <Category>{tutorial.category}</Category>

          <WatchButton
            href={tutorial.videoUrl}
            target="_blank"
            rel="noreferrer"
          >
            <PlayArrow />
            Watch Tutorial
          </WatchButton>

          <ActionBar>
            <ActionButton
              color="#6c757d"
              onClick={() => setMode("normal")}
            >
              <Close fontSize="small" />
              Close
            </ActionButton>
          </ActionBar>
        </Body>
      </Card>
    );
  }

  // ===================== NORMAL MODE =====================
  return (
    <Card>
      <Thumbnail src={tutorial.thumbnail} />

      <Body>
        <Title>{tutorial.title}</Title>

        <Description>
          {tutorial.description.length > 90
            ? tutorial.description.substring(0, 90) + "..."
            : tutorial.description}
        </Description>

        <Category>{tutorial.category}</Category>

        <ActionBar>
          <ActionButton
            color="#0d6efd"
            onClick={() => setMode("view")}
          >
            <Visibility fontSize="small" />
            View
          </ActionButton>

          <ActionButton
            color="#ffc107"
            onClick={() => setMode("edit")}
          >
            <Edit fontSize="small" />
            Edit
          </ActionButton>

          <ActionButton
            color="#dc3545"
            onClick={() => setMode("delete")}
          >
            <Delete fontSize="small" />
            Delete
          </ActionButton>
        </ActionBar>
      </Body>
    </Card>
  );
};

export default TutorialCard;