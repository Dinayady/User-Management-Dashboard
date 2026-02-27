export const GenderIcon = ({ gender }) => {
    const icons = {
        'female': '♀️',
        'male': '♂️'
    };

    return (
        <span>
            {icons[gender]}
        </span>
    );
};