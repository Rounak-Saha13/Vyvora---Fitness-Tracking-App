import React, { useState } from "react";
import styled from "styled-components";
import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";

const Card = styled.div`
  width: 330px;
  min-height: 430px;
  background: ${({ theme }) => theme.card};
  border-radius: 16px;
  box-shadow: 0px 5px 18px rgba(0, 0, 0, 0.15);
  overflow: hidden;
`;

const AddCard = styled(Card)`
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    transform: translateY(-6px);
  }
`;

const AddContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const AddCircle = styled.div`
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: ${({ theme }) => theme.primary};
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const AddText = styled.div`
  margin-top: 20px;
  font-size: 20px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
`;

const Form = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const Heading = styled.div`
  font-size: 22px;
  font-weight: 600;
  color: ${({ theme }) => theme.primary};
`;

const Input = styled.input`
  padding: 12px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.text_secondary + "55"};
  outline: none;
  font-size: 14px;
`;

const TextArea = styled.textarea`
  padding: 12px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.text_secondary + "55"};
  resize: none;
  outline: none;
  font-size: 14px;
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

  border: none;
  border-radius: 10px;
  cursor: pointer;

  font-size: 15px;
  font-weight: 600;
  font-family: inherit;

  transition: all 0.25s ease;

  background: ${({ primary, theme }) =>
    primary ? theme.primary : "#ddd"};

  color: ${({ primary }) => (primary ? "#fff" : "#222")};

  &:hover {
    opacity: 0.9;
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

    await onAdd(tutorial);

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
      <AddCard onClick={() => setOpen(true)}>
        <AddContent>
          <AddCircle>
            <AddIcon sx={{ fontSize: 40 }} />
          </AddCircle>

          <AddText>Add Tutorial</AddText>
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