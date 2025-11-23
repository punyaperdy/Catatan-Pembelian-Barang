function validateInput(input) {
    return input && input.trim() !== '';
}

function formatDate(date) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString(undefined, options);
}

function filterItems(items, searchTerm) {
    if (!searchTerm) {
        return items;
    }
    return items.filter(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
}