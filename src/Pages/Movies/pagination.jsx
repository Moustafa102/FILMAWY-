
import { Pagination } from 'react-bootstrap';

function PaginationMovies({ currentPage, totalPages, onPageChange }) {

    const maxPagesToShow = 10;
    const startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    const endPage = Math.min(totalPages, startPage + maxPagesToShow - 1);


    const pages = [];
    for (let number = startPage; number <= endPage; number++) {
        pages.push(
            <Pagination.Item key={number} active={number === currentPage} onClick={() => onPageChange(number)}>
                {number}
            </Pagination.Item>
        );
    }



    return (
        <Pagination className="justify-content-center mb-5">
            
            <Pagination.Prev onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1} />
            {pages}
            <Pagination.Next onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages} />
        
        </Pagination>
    );

}

export default PaginationMovies;