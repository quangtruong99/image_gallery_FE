export var formatDate = function (isoString) {
    var date = new Date(isoString);
    return date.toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    });
};
