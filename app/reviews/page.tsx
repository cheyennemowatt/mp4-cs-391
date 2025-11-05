"use client";

import { useState } from "react";
import styled from "styled-components";
import { ReviewType } from "@/types/ReviewTypes";

const Page = styled.main`
  width: 100vw;
  padding: 4vw;
`;

const Heading = styled.h1`
  font-size: calc(2px + 3vw);
  font-weight: bold;
  text-align: center;
  margin: 0 0 3vw 0;
`;

const Form = styled.form`
  width: 100%;
  background: #f3f4f6;
  border-radius: 1vw;
  padding: 3vw;
  display: flex;
  flex-direction: column;
    justify-content: center;
  gap: 2vw;
`;

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 2vw;
  width: 100%;
`;

const Input = styled.input`
  flex: 1 1 40%;
  padding: 1.2vw;
  border: 0.2vw solid #d1d5db;
  border-radius: 1vw;
  font-size: calc(2px + 1.6vw);
  background: #ffffff;
`;

const TextArea = styled.textarea`
  width: 100%;
  
  padding: 1.2vw;
  border: 0.2vw solid #d1d5db;
  border-radius: 1vw;
  font-size: calc(2px + 1.6vw);
  background: #ffffff;
`;

const Button = styled.button`
  align-self: center;
  padding: 1.2vw 3vw;
  border: 0;
  border-radius: 1vw;
  background: #0f766e;
  color: #ffffff;
  font-size: calc(2px + 1.6vw);
  cursor: pointer;
`;

const List = styled.section`
  width: 100%;
  margin-top: 4vw;
  display: flex;
  flex-direction: column;
  gap: 2vw;
`;

const Card = styled.article`
  width: 100%;
  border: 0.2vw solid #e5e7eb;
  border-radius: 1vw;
  background: #ffffff;
  padding: 2vw;
`;

const Title = styled.h2`
  font-size: calc(2px + 2vw);
  font-weight: bold;
  margin: 0 0 1vw 0;
`;

const Body = styled.p`
  font-size: calc(2px + 1.6vw);
  margin: 0;
  
`;

export default function ReviewsPage() {
    const [title, setTitle] = useState("");
    const [text, setText] = useState("");
    const [reviews, setReviews] = useState<ReviewType[]>([]);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!title || !text) {
            alert("Please fill out both fields!");
            return;
        }
        const newReview: ReviewType = {
            id: String(Date.now()),
            title,
            text,
        };
        setReviews([newReview, ...reviews]);
        setTitle("");
        setText("");
    }

    return (
        <Page>
            <Heading>Artwork Reviews</Heading>

            <Form onSubmit={handleSubmit}>
                <Row>
                    <Input
                        type="text"
                        placeholder="Write photo title/description here…"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </Row>

                <TextArea
                    placeholder="Write your review here…"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />

                <Button type="submit">Submit</Button>
            </Form>

            <List>
                {reviews.map((r) => (
                    <Card key={r.id}>
                        <Title>{r.title}</Title>
                        <Body>{r.text}</Body>
                    </Card>
                ))}
                {reviews.length === 0 && <Body>No reviews yet. Be the first!</Body>}
            </List>
        </Page>
    );
}
