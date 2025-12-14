


// export default function Container({ children }) {
//   return (
//     <div className={ `max-w-[1320px] mx-auto`}>
//       {children}
//     </div>
//   );
// }
const Container = ({ children, className }) => {
    return (
        <div className={`max-w-[1320px] mx-auto px-4 relative overflow-visible ${className}`}>
            {children}
        </div>
    );
};

export default Container;
