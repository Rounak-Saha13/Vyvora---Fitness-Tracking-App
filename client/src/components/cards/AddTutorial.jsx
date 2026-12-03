import React, { useState } from "react";
import styled from "styled-components";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";

const Card = styled.div`
  width: 100%;
  max-width: 390px;
  justify-self: center;
  min-width: 0;
  border: 1px solid #e8eef6;
  border-radius: 20px;
  background: #ffffff;
  box-shadow: 0 14px 30px rgba(35, 55, 92, 0.08);
  overflow: hidden;
`;

const AddCard = styled.button`
  width: 100%;
  min-height: 340px;
  padding: 24px;
  border: 1px dashed #b8c8df;
  border-radius: 20px;
  color: inherit;
  background:
    radial-gradient(circle at 50% 34%, rgba(59, 130, 246, 0.12), transparent 150px),
    linear-gradient(160deg, #ffffff, #f8fbff);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-family: inherit;
  transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease;

  &:hover {
    transform: translateY(-4px);
    border-color: #60a5fa;
    box-shadow: 0 18px 34px rgba(37, 99, 235, 0.12);
  }
`;

const AddContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const AddCircle = styled.div`
  width: 66px;
  height: 66px;
  border-radius: 21px;
  background: linear-gradient(145deg, #3b82f6, #1d4ed8);
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 12px 24px rgba(37, 99, 235, 0.26);
`;

const AddText = styled.div`
  margin-top: 18px;
  color: #172033;
  font-size: 18px;
  font-weight: 800;
`;

const AddHint = styled.div`
  max-width: 210px;
  margin-top: 6px;
  color: #94a3b8;
  font-size: 12px;
  line-height: 1.6;
  text-align: center;
`;

const Form = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const Heading = styled.div`
  color: #172033;
  font-size: 20px;
  font-weight: 800;
`;

const Input = styled.input`
  box-sizing: border-box;
  width: 100%;
  padding: 11px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 11px;
  outline: none;
  color: #26344d;
  background: #fbfdff;
  font: inherit;
  font-size: 12px;

  &:focus {
    border-color: #60a5fa;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
`;

const TextArea = styled.textarea`
  box-sizing: border-box;
  width: 100%;
  padding: 11px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 11px;
  resize: none;
  outline: none;
  color: #26344d;
  background: #fbfdff;
  font: inherit;
  font-size: 12px;

  &:focus {
    border-color: #60a5fa;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 12px;
`;

const Button = styled.button`
  flex: 1;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;

  height: 48px;

  border: 1px solid ${({ primary }) => (primary ? "transparent" : "#e2e8f0")};
  border-radius: 11px;
  cursor: pointer;

  font-size: 12px;
  font-weight: 800;
  font-family: inherit;

  transition: all 0.25s ease;

  background: ${({ primary }) =>
    primary
      ? "linear-gradient(135deg, #3b82f6, #1d4ed8)"
      : "#ffffff"};

  color: ${({ primary }) => (primary ? "#fff" : "#64748b")};

  &:hover {
    transform: translateY(-1px);
    opacity: 0.95;
  }

  svg {
    display: block;
    font-size: 18px;
  }
`;

const AddTutorial = ({ onAdd }) => {
  const [open, setOpen] = useState(false);

  const [tutorial, setTutorial] = useState({
    title: "",
    description: "",
    thumbnail: "",
    videoUrl: "",
    category: "",
  });

  const handleChange = (e) => {
    setTutorial({
      ...tutorial,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    if (
      !tutorial.title ||
      !tutorial.description ||
      !tutorial.thumbnail ||
      !tutorial.videoUrl ||
      !tutorial.category
    ) {
      alert("Please fill all fields");
      return;
    }

    const added = await onAdd(tutorial);
    if (!added) return;

    setTutorial({
      title: "",
      description: "",
      thumbnail: "",
      videoUrl: "",
      category: "",
    });

    setOpen(false);
  };

  if (!open) {
    return (
      <AddCard type="button" onClick={() => setOpen(true)}>
        <AddContent>
          <AddCircle>
            <AddIcon sx={{ fontSize: 40 }} />
          </AddCircle>

          <AddText>Create a tutorial</AddText>
          <AddHint>Share a technique or guide with your training library.</AddHint>
        </AddContent>
      </AddCard>
    );
  }

  return (
    <Card>
      <Form>
        <Heading>Add Tutorial</Heading>

        <Input
          placeholder="Title"
          name="title"
          value={tutorial.title}
          onChange={handleChange}
        />

        <TextArea
          rows={3}
          placeholder="Description"
          name="description"
          value={tutorial.description}
          onChange={handleChange}
        />

        <Input
          placeholder="Category"
          name="category"
          value={tutorial.category}
          onChange={handleChange}
        />

        <Input
          placeholder="Thumbnail URL"
          name="thumbnail"
          value={tutorial.thumbnail}
          onChange={handleChange}
        />

        <Input
          placeholder="Video URL"
          name="videoUrl"
          value={tutorial.videoUrl}
          onChange={handleChange}
        />

        <ButtonContainer>
          <Button onClick={() => setOpen(false)}>
            <CloseIcon  /> Cancel
          </Button>

          <Button primary onClick={handleSubmit}>
            <AddIcon /> Add
          </Button>
        </ButtonContainer>
      </Form>
    </Card>
  );
};

export default AddTutorial;