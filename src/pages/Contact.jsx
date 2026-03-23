import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ContactCard } from "../components/ContactCard";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { getContacts } from "../services/api";

export const Contact = () => {
    const { store, dispatch } = useGlobalReducer();

    useEffect(() => {
        const fetchContacts = async () => {
            const contacts = await getContacts();
            dispatch({ type: "set_contacts", payload: contacts });
        };
        fetchContacts();
    }, []);

    return (
        <div className="container mt-5">
            <div className="d-flex justify-content-end mb-4">
                <Link to="/add-contact" className="btn btn-success">
                    Add new contact
                </Link>
            </div>
            <div id="contacts" className="panel-collapse collapse show" aria-expanded="true">
                <ul className="list-group pull-down shadow-sm" id="contact-list">
                    {store.contacts && store.contacts.length > 0 ? (
                        store.contacts.map((contact) => (
                            <ContactCard key={contact.id} contact={contact} />
                        ))
                    ) : (
                        <li className="list-group-item text-center p-5">
                            <h4 className="text-muted">No contacts found.</h4>
                            <p>Click the button above to add your first contact!</p>
                        </li>
                    )}
                </ul>
            </div>
        </div>
    );
};
