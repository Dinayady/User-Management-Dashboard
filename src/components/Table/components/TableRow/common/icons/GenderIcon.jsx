export const GenderIcon = ({ gender }) => {
    const icons = {
        'мужской': '♂️',
        'женский': '♀️',
        female: '♀️',
        male: '♂️'
    };

    return (
        <span>
            {icons[gender?.toLowerCase()] || gender}
        </span>
    );
};