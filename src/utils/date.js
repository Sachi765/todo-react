export const CurrentDate = () => {
    const d = new Date();
    const year = d.getFullYear();
    const month = (d.getMonth() + 1).toString().padStart(2, '0');
    const day = d.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
}

const parseDate =(date) => {
    const [y,m,d] = date.split('-').map(Number);
    return new Date(y,m - 1,d);
};

export const calculateRemainingDays = (limit) =>{
    if(limit === '') return null;
    const todayDate = parseDate(CurrentDate());
    const limitDate = parseDate(limit);
    return (limitDate - todayDate) / (1000 * 60 * 60 * 24 );
}

export const limitStatusClass = (limit) =>{
    switch (limit) {
        case limit < 0:
            return 'overLimit';
            break;
        case 0:
            return 'today';
            break;
        default:
            return 'feature';
    }
}

export const limitStatusText = (className,date) =>{
    switch (className) {
        case 'overLimit':
            return '期限切れ';
            break;
        case 'today':
            return '本日締切';
            break;
        default:
           return `あと${date}日`;     
    }
}
