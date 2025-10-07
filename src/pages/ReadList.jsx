import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBooks } from '../AddtoDB';
import Book from './Book';


const ReadList = () => {
    const [readList, setReadList] = useState([]);
    const [sort, setSort] = useState('');
    const data = useLoaderData();

    useEffect(() => {
        const value = getStoredBooks();
        const get_value = value.map(id => parseInt(id));
        const matched_data = data.filter(book => get_value.includes(book.bookId));
        setReadList(matched_data);
        // console.log(get_value, matched_data);
    }, [data]);


    // Sort data
    const sortData = (type) => {
        setSort(type);
        if (type === 'Pages') {
            const sorted = [...readList].sort((a, b) => a.totalPages - b.totalPages);
            setReadList(sorted);
        }
        if (type === 'Rating') {
            const sorted = [...readList].sort((a, b) => b.rating - a.rating);
            setReadList(sorted);
        }
    }  




    return (
        <div >
            <div className="flex justify-center items-center gap-5 my-10">
                <details className="dropdown">
                    <summary className="btn m-1">Sort By : {sort?sort:""}</summary>
                    <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
                        <li><a onClick={() => sortData('Pages')}>Pages</a></li>
                        <li><a onClick={() => sortData('Rating')}>Rating</a></li>
                    </ul>
                </details>
            </div>


            <Tabs>
                <TabList>
                    <Tab>Read Book List</Tab>
                    <Tab>My Wish List</Tab>
                </TabList>

                <TabPanel>
                    <h2>Any content {readList.length}</h2>
                    {

                        readList.map(b => <Book key={b.bookId} singleBook={b} />)

                    }
                </TabPanel>
                <TabPanel>
                    <h2>Any content 2</h2>
                </TabPanel>
            </Tabs>
        </div>
    );
};

export default ReadList;
