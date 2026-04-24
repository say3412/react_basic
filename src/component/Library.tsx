import React from "react";
import Book from "./Book";

function Library() {
    return (
        <>
            <Book title="어린왕자" author="생떽지 베리"/>
            <Book title="너에게 들려주고 싶은 이야기" author="이사라"/>
            <Book title="한입으로 먹는 노드" author="김도균"/>
        </>
    );
}

export default Library