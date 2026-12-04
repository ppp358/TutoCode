
const searchInput = document.getElementById("courseSearch");

const courseCards = document.querySelectorAll(".course-card");

const noResults = document.getElementById("noResults");
const searchStatus = document.getElementById("searchStatus");

if (searchInput) {

    const updateSearchStatus = function (visibleCount) {
        if (!searchStatus) {
            return;
        }

        if (!searchInput.value.trim()) {
            searchStatus.textContent = "Showing all courses.";
            return;
        }

        if (visibleCount === 0) {
            searchStatus.textContent = "No matching courses found.";
            return;
        }

        const label = visibleCount === 1 ? "course" : "courses";
        searchStatus.textContent = visibleCount + " " + label + " found.";
    };

    searchInput.addEventListener("input", function () {

        const searchValue = searchInput.value
            .toLowerCase()
            .trim();

        let visibleCount = 0;

        courseCards.forEach(function (card) {

            const courseName = (card.dataset.course || "").toLowerCase();

            const courseText = card.textContent.toLowerCase();

            const matches =
                courseName.includes(searchValue) ||
                courseText.includes(searchValue);

            card.hidden = !matches;

            if (matches) {
                visibleCount++;
            }

        });

        if (noResults) {
            noResults.hidden = visibleCount !== 0;
        }

        updateSearchStatus(visibleCount);

    });

    updateSearchStatus(courseCards.length);

}
