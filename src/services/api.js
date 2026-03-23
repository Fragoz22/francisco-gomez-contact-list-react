const BASE_URL = "https://playground.4geeks.com/contact";
const SLUG = "frant_agenda";

export const getContacts = async () => {
    try {
        const response = await fetch(`${BASE_URL}/agendas/${SLUG}/contacts`);
        if (response.status === 404) {
            // Agenda doesn't exist, create it
            await createAgenda();
            return [];
        }
        if (!response.ok) throw new Error("Could not fetch contacts");
        const data = await response.json();
        return data.contacts;
    } catch (error) {
        console.error("Error fetching contacts:", error);
        return [];
    }
};

export const createAgenda = async () => {
    try {
        const response = await fetch(`${BASE_URL}/agendas/${SLUG}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" }
        });
        if (!response.ok) throw new Error("Could not create agenda");
        return await response.json();
    } catch (error) {
        console.error("Error creating agenda:", error);
    }
};

export const createContact = async (contact) => {
    try {
        const response = await fetch(`${BASE_URL}/agendas/${SLUG}/contacts`, {
            method: "POST",
            body: JSON.stringify(contact),
            headers: { "Content-Type": "application/json" }
        });
        if (!response.ok) throw new Error("Could not create contact");
        return await response.json();
    } catch (error) {
        console.error("Error creating contact:", error);
        throw error;
    }
};

export const updateContact = async (id, contact) => {
    try {
        const response = await fetch(`${BASE_URL}/agendas/${SLUG}/contacts/${id}`, {
            method: "PUT",
            body: JSON.stringify(contact),
            headers: { "Content-Type": "application/json" }
        });
        if (!response.ok) throw new Error("Could not update contact");
        return await response.json();
    } catch (error) {
        console.error("Error updating contact:", error);
        throw error;
    }
};

export const deleteContact = async (id) => {
    try {
        const response = await fetch(`${BASE_URL}/agendas/${SLUG}/contacts/${id}`, {
            method: "DELETE"
        });
        if (!response.ok) throw new Error("Could not delete contact");
        return true;
    } catch (error) {
        console.error("Error deleting contact:", error);
        throw error;
    }
};
