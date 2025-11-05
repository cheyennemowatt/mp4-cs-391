"use client";

import styled from "styled-components";
import getData from "@/lib/getData";
import { ObjectType } from "@/types/ObjectTypes";
import Image from "next/image";
import { useEffect, useState } from "react";

const Gallery = styled.main`
    display: flex;
    flex-wrap: wrap;
    gap: 2vw;
    padding: 4vw;
    width: 80%;
    margin: 0 auto;
    justify-content: center;
`;

const Card = styled.article`
    flex: 1 1 22vw;     /* ~4 columns on wide screens */
    background: #ffffff;
    border-radius: 1vw;
    box-shadow: 0 0.6vw 1.2vw rgba(0, 0, 0, 0.08);
    overflow: hidden;
    text-align: center;
`;

const ImageWrap = styled.div`
    position: relative;
    width: 100%;
    padding-top: 62.5%;
`;

const Title = styled.h2`
    font-size: calc(2px + 2vw);
    font-weight: bold;
    color: #333;
    padding: 1vw;
    line-height: 1.2;
`;
export default function Home() {
    const [artworks, setArtworks] = useState<ObjectType[]>([]);

    useEffect(() => {
        (async () => {
            const data = await getData(); // includes hasimage=1 & size=100
            setArtworks(
                Array.isArray(data.records)
                    ? data.records.filter((a:ObjectType) => a.primaryimageurl)
                    : []
            );
        })();
    }, []);

    return (
        <Gallery>
            {artworks.map((art) => (
                <Card key={art.objectid}>
                    <ImageWrap>
                        <Image
                            src={art.primaryimageurl!}
                            alt={art.title}
                            fill
                            style={{ objectFit: "cover" }}
                            sizes="25vw"
                        />
                    </ImageWrap>
                    <Title>{art.title}</Title>
                </Card>
            ))}
        </Gallery>
    );
}