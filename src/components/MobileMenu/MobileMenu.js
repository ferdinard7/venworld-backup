import React, { Fragment, useState } from 'react';
import List from "@mui/material/List";
import ListItem from "@mui/material/List";
import Collapse from "@mui/material/Collapse";
import { Link } from "react-router-dom";

const menus = [
    {
        id: 1,
        title: 'Home',
        link: '/',
    },
    {
        id: 2,
        title: 'About Us',
        link: '/about',
    },
    {
        id: 3,
        title: 'Company',
        link: '/',
        submenu: [
            {
                id: 41,
                title: 'Pricing',
                link: '/pricing'
            },
            {
                id: 42,
                title: 'Courses',
                link: '/'
            },
            {
                id: 43,
                title: 'Events',
                link: '/'
            },
             {
                id: 44,
                title: 'Meet Our Team',
                link: '/team'
            }
        ]
    },
    {
        id: 4,
        title: 'Solution',
        link: '/',
        submenu: [
            {
                id: 41,
                title: 'Services',
                link: '/services'
            },
            {
                id: 42,
                title: 'Products',
                link: '/'
            },
            {
                id: 43,
                title: 'Portfolios',
                link: '/portfolios'
            }
        ]
    },
    {
        id: 6,
        title: 'News',
        link: '/news',
    },
    {
        id: 6,
        title: 'Career',
        link: '/',
    },
    {
        id: 7,
        title: 'Contact Us',
        link: '/contact',
    },
    {
        id: 8,
        title: 'FAQ',
        link: '/faq',
    },
      {
        id: 9,
        title: 'Request a Quote',
        link: '/',
    }



]

const MobileMenu = () => {

    const [openId, setOpenId] = useState(0);

    const ClickHandler = () => {
        window.scrollTo(10, 0);
    }

    return (
        <ul className="main_menu_list clearfix">
            {menus.map((item, mn) => {
                return (
                    <ListItem className={item.id === openId ? 'active' : null} key={mn}>
                        {item.submenu ?
                            <Fragment>
                                <p onClick={() => setOpenId(item.id === openId ? 0 : item.id)}>{item.title}
                                    <i className={item.id === openId ? 'fa fa-angle-up' : 'fa fa-angle-down'}></i>
                                </p>
                                <Collapse in={item.id === openId} timeout="auto" unmountOnExit>
                                    <List className="subMenu">
                                        <Fragment>
                                            {item.submenu.map((submenu, i) => {
                                                return (
                                                    <ListItem key={i}>
                                                        <Link onClick={ClickHandler} className="active"
                                                            to={submenu.link}>{submenu.title}</Link>
                                                    </ListItem>
                                                )
                                            })}
                                        </Fragment>
                                    </List>
                                </Collapse>
                            </Fragment>
                            : <Link className="active"
                                to={item.link}>{item.title}</Link>
                        }
                    </ListItem>
                )
            })}
        </ul>
    )
}

export default MobileMenu;